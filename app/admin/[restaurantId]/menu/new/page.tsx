import { supabase } from '@/lib/supabase/client'
import MenuItemForm from '../MenuItemForm'

interface PageProps {
  params: Promise<{
    restaurantId: string
  }>
  searchParams: Promise<{
    category?: string
  }>
}

export default async function NewMenuItemPage({ params, searchParams }: PageProps) {
  const { restaurantId } = await params
  const { category } = await searchParams

  // Get restaurant
  const { data: restaurant } = await supabase
    .from('restaurants')
    .select('*')
    .eq('id', restaurantId)
    .single()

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
          <h1 className="text-2xl font-bold text-gray-900 mb-6">
            Add New Menu Item
          </h1>
          
          <MenuItemForm
            restaurantId={restaurantId}
            categories={categories || []}
            defaultCategoryId={category}
            mode="create"
          />
        </div>
      </div>
    </div>
  )
}