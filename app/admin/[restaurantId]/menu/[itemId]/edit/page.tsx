import { supabase } from '@/lib/supabase/client'
import { notFound } from 'next/navigation'
import MenuItemForm from '../../MenuItemForm'

interface PageProps {
  params: Promise<{
    restaurantId: string
    itemId: string
  }>
}

export default async function EditMenuItemPage({ params }: PageProps) {
  const { restaurantId, itemId } = await params

  // Get the menu item
  const { data: menuItem, error } = await supabase
    .from('menu_items')
    .select('*')
    .eq('id', itemId)
    .eq('restaurant_id', restaurantId)
    .single()

  if (error || !menuItem) {
    notFound()
  }

  // Get categories
  const { data: categories } = await supabase
    .from('categories')
    .select('*')
    .eq('restaurant_id', restaurantId)
    .order('display_order', { ascending: true })

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Edit Menu Item
          </h1>
          <p className="text-sm text-gray-600 mb-6">
            Update details for {menuItem.name}
          </p>
          
          <MenuItemForm
            restaurantId={restaurantId}
            categories={categories || []}
            existingItem={menuItem}
            mode="edit"
          />
        </div>
      </div>
    </div>
  )
}