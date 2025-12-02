'use client'

import Link from 'next/link'
import { useState } from 'react'
import { supabase } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

interface MenuItem {
  id: string
  name: string
  name_lo?: string
  description?: string
  price: number
  is_active: boolean
  is_featured: boolean
  spicy_level?: number
  tags?: string[]
}

export default function MenuItemsList({ 
  items, 
  restaurantId 
}: { 
  items: MenuItem[]
  restaurantId: string 
}) {
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const router = useRouter()

  const handleDelete = async (itemId: string, itemName: string) => {
    if (!confirm(`Are you sure you want to delete "${itemName}"?`)) {
      return
    }

    setDeletingId(itemId)

    const { error } = await supabase
      .from('menu_items')
      .delete()
      .eq('id', itemId)

    if (error) {
      alert('Error deleting item: ' + error.message)
      setDeletingId(null)
    } else {
      router.refresh()
    }
  }

  const handleToggleActive = async (itemId: string, currentStatus: boolean) => {
    const { error } = await supabase
      .from('menu_items')
      .update({ is_active: !currentStatus })
      .eq('id', itemId)

    if (error) {
      alert('Error updating item: ' + error.message)
    } else {
      router.refresh()
    }
  }

  if (items.length === 0) {
    return (
      <div className="px-6 py-12 text-center text-gray-500">
        No items in this category yet
      </div>
    )
  }

  return (
    <div className="divide-y">
      {items.map((item) => (
        <div 
          key={item.id} 
          className={`px-6 py-4 hover:bg-gray-50 transition-colors ${
            !item.is_active ? 'opacity-50' : ''
          }`}
        >
          <div className="flex items-start gap-4">
            {/* Item Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold text-gray-900">
                  {item.name}
                </h3>
                {item.is_featured && (
                  <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-full">
                    ⭐ Featured
                  </span>
                )}
                {!item.is_active && (
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                    Hidden
                  </span>
                )}
              </div>
              
              {item.name_lo && (
                <p className="text-sm text-gray-600 mb-1">{item.name_lo}</p>
              )}
              
              {item.description && (
                <p className="text-sm text-gray-600 mb-2">{item.description}</p>
              )}
              
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-lg font-bold text-gray-900">
                  {item.price.toLocaleString()} ₭
                </span>
                
                {item.spicy_level && item.spicy_level > 0 && (
                  <span className="text-sm">
                    {'🌶️'.repeat(item.spicy_level)}
                  </span>
                )}
                
                {item.tags && item.tags.map((tag) => (
                  <span 
                    key={tag}
                    className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <Link
                href={`/admin/${restaurantId}/menu/${item.id}/edit`}
                className="px-3 py-1.5 text-sm bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition-colors"
              >
                Edit
              </Link>
              
              <button
                onClick={() => handleToggleActive(item.id, item.is_active)}
                className="px-3 py-1.5 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
              >
                {item.is_active ? 'Hide' : 'Show'}
              </button>
              
              <button
                onClick={() => handleDelete(item.id, item.name)}
                disabled={deletingId === item.id}
                className="px-3 py-1.5 text-sm bg-red-50 text-red-600 rounded hover:bg-red-100 transition-colors disabled:opacity-50"
              >
                {deletingId === item.id ? '...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
// ```

// ---

// ## Test It!

// **Click on "Manage Menu" from your dashboard**, or visit:
// ```
// http://localhost:3000/admin/YOUR-RESTAURANT-ID/menu