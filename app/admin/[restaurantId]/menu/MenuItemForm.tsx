'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

interface Category {
  id: string
  name: string
  name_lo?: string
}

interface MenuItemFormProps {
  restaurantId: string
  categories: Category[]
  defaultCategoryId?: string
  mode: 'create' | 'edit'
  existingItem?: any
}

export default function MenuItemForm({
  restaurantId,
  categories,
  defaultCategoryId,
  mode,
  existingItem,
}: MenuItemFormProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Form state
  const [formData, setFormData] = useState({
    name: existingItem?.name || '',
    name_lo: existingItem?.name_lo || '',
    description: existingItem?.description || '',
    description_lo: existingItem?.description_lo || '',
    category_id: existingItem?.category_id || defaultCategoryId || categories[0]?.id || '',
    price: existingItem?.price || '',
    original_price: existingItem?.original_price || '',
    spicy_level: existingItem?.spicy_level || 0,
    is_featured: existingItem?.is_featured || false,
    is_active: existingItem?.is_active ?? true,
    tags: existingItem?.tags?.join(', ') || '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    // Validate
    if (!formData.name || !formData.price || !formData.category_id) {
      setError('Please fill in all required fields')
      setLoading(false)
      return
    }

    const price = parseFloat(formData.price as string)
    if (isNaN(price) || price <= 0) {
      setError('Please enter a valid price')
      setLoading(false)
      return
    }

    // Prepare data
    const itemData = {
      restaurant_id: restaurantId,
      category_id: formData.category_id,
      name: formData.name,
      name_lo: formData.name_lo || null,
      description: formData.description || null,
      description_lo: formData.description_lo || null,
      price: price,
      original_price: formData.original_price ? parseFloat(formData.original_price as string) : null,
      spicy_level: parseInt(formData.spicy_level as string) || 0,
      is_featured: formData.is_featured,
      is_active: formData.is_active,
      tags: formData.tags
        ? (formData.tags as string).split(',').map(t => t.trim()).filter(t => t)
        : [],
      has_variants: false,
      display_order: 999, // Will be at the end
    }

    try {
      if (mode === 'create') {
        const { error: insertError } = await supabase
          .from('menu_items')
          .insert(itemData)

        if (insertError) throw insertError
      } else {
        const { error: updateError } = await supabase
          .from('menu_items')
          .update(itemData)
          .eq('id', existingItem.id)

        if (updateError) throw updateError
      }

      // Success - redirect back to menu
      router.push(`/admin/${restaurantId}/menu`)
      router.refresh()
    } catch (err: any) {
      setError(err.message || 'Failed to save item')
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Name (English) */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Name (English) <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Grilled Pork Neck"
          required
        />
      </div>

      {/* Name (Lao) */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Name (Lao)
        </label>
        <input
          type="text"
          value={formData.name_lo}
          onChange={(e) => setFormData({ ...formData, name_lo: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="ຄໍໝູປີ້ງ"
        />
      </div>

      {/* Description (English) */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Description (English)
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          rows={3}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Tender pork neck marinated in Lao spices..."
        />
      </div>

      {/* Description (Lao) */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Description (Lao)
        </label>
        <textarea
          value={formData.description_lo}
          onChange={(e) => setFormData({ ...formData, description_lo: e.target.value })}
          rows={3}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Optional Lao description..."
        />
      </div>

      {/* Category */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Category <span className="text-red-500">*</span>
        </label>
        <select
          value={formData.category_id}
          onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          required
        >
          <option value="">Select category...</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name} {cat.name_lo && `• ${cat.name_lo}`}
            </option>
          ))}
        </select>
      </div>

      {/* Price & Original Price */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Price (LAK) <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="45000"
            min="0"
            step="1000"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Original Price (optional)
          </label>
          <input
            type="number"
            value={formData.original_price}
            onChange={(e) => setFormData({ ...formData, original_price: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="50000"
            min="0"
            step="1000"
          />
          <p className="text-xs text-gray-500 mt-1">For showing discounts</p>
        </div>
      </div>

      {/* Spicy Level */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Spicy Level (0-5)
        </label>
        <select
          value={formData.spicy_level}
          onChange={(e) => setFormData({ ...formData, spicy_level: parseInt(e.target.value) })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="0">Not Spicy</option>
          <option value="1">🌶️ Mild</option>
          <option value="2">🌶️🌶️ Medium</option>
          <option value="3">🌶️🌶️🌶️ Hot</option>
          <option value="4">🌶️🌶️🌶️🌶️ Very Hot</option>
          <option value="5">🌶️🌶️🌶️🌶️🌶️ Extremely Hot</option>
        </select>
      </div>

      {/* Tags */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Tags (comma-separated)
        </label>
        <input
          type="text"
          value={formData.tags}
          onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="popular, spicy, vegetarian, grilled"
        />
        <p className="text-xs text-gray-500 mt-1">
          Separate tags with commas. Examples: popular, spicy, vegetarian, halal, new
        </p>
      </div>

      {/* Checkboxes */}
      <div className="space-y-3">
        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={formData.is_featured}
            onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <span className="text-sm text-gray-700">
            ⭐ Featured item (show "Popular" badge)
          </span>
        </label>

        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={formData.is_active}
            onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <span className="text-sm text-gray-700">
            Visible to customers
          </span>
        </label>
      </div>

      {/* Buttons */}
      <div className="flex gap-4 pt-4 border-t">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? 'Saving...' : mode === 'create' ? 'Add Menu Item' : 'Save Changes'}
        </button>
        
        <Link
          href={`/admin/${restaurantId}/menu`}
          className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
        >
          Cancel
        </Link>
      </div>
    </form>
  )
}