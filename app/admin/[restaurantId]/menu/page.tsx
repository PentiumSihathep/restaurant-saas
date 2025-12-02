import { supabase } from '@/lib/supabase/client'
import Link from 'next/link'
import MenuItemsList from './MenuItemsList'

interface PageProps {
  params: Promise<{
    restaurantId: string
  }>
}

export default async function MenuManagePage({ params }: PageProps) {
  const { restaurantId } = await params

  const { data: restaurant } = await supabase
    .from('restaurants')
    .select('*')
    .eq('id', restaurantId)
    .single()

  const { data: categories } = await supabase
    .from('categories')
    .select('*, menu_items (*)')
    .eq('restaurant_id', restaurantId)
    .order('display_order', { ascending: true })

  const sortedCategories = categories?.map(category => ({
    ...category,
    menu_items: category.menu_items.sort((a: any, b: any) => 
      a.display_order - b.display_order
    )
  })) || []

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href={`/admin/${restaurantId}`} className="text-gray-600 hover:text-gray-900">
                ← Back
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Manage Menu</h1>
                <p className="text-sm text-gray-600">{restaurant?.name}</p>
              </div>
            </div>
            <Link href={`/admin/${restaurantId}/menu/new`} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold">
              + Add Item
            </Link>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 py-8">
        {sortedCategories.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <div className="text-6xl mb-4">🍽️</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No menu items yet</h3>
          </div>
        ) : (
          <div className="space-y-8">
            {sortedCategories.map((category) => (
              <div key={category.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
                <div className="bg-gray-50 px-6 py-4 border-b">
                  <h2 className="text-xl font-semibold text-gray-900">{category.name}</h2>
                </div>
                <MenuItemsList items={category.menu_items} restaurantId={restaurantId} />
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
