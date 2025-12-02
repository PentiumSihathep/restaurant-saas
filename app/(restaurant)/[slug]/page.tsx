import { supabase } from '@/lib/supabase/client'
import { notFound } from 'next/navigation'
import Image from 'next/image'

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

export default async function RestaurantMenuPage({ params }: PageProps) {
  const { slug } = await params  // ← Add 'await' here
  
  // Fetch restaurant
  const { data: restaurant, error: restaurantError } = await supabase
    .from('restaurants')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'active')
    .single()
  
  if (restaurantError || !restaurant) {
    notFound()
  }
  
  // Fetch categories with their menu items
  const { data: categories } = await supabase
    .from('categories')
    .select(`
      *,
      menu_items (*)
    `)
    .eq('restaurant_id', restaurant.id)
    .eq('is_active', true)
    .order('display_order', { ascending: true })
  
  // Sort menu items within each category
  const sortedCategories = categories?.map(category => ({
    ...category,
    menu_items: category.menu_items
      .filter((item: any) => item.is_active)
      .sort((a: any, b: any) => a.display_order - b.display_order)
  })) || []
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header 
        className="text-white py-8 px-4"
        style={{ backgroundColor: restaurant.primary_color }}
      >
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">{restaurant.name}</h1>
          {restaurant.language === 'both' && restaurant.name_lo && (
            <p className="text-xl opacity-90">{restaurant.name_lo}</p>
          )}
          {restaurant.description && (
            <p className="mt-3 text-sm opacity-90">{restaurant.description}</p>
          )}
          
          {/* Contact Info */}
          <div className="mt-4 flex flex-wrap gap-4 text-sm">
            {restaurant.phone && (
              <a href={`tel:${restaurant.phone}`} className="opacity-90 hover:opacity-100">
                📞 {restaurant.phone}
              </a>
            )}
            {restaurant.address && (
              <span className="opacity-90">📍 {restaurant.address}</span>
            )}
          </div>
        </div>
      </header>
      
      {/* Menu */}
      <main className="max-w-4xl mx-auto py-8 px-4">
        {sortedCategories.map((category: any) => (
          <section key={category.id} className="mb-12">
            {/* Category Header */}
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-gray-900">
                {category.name}
              </h2>
              {restaurant.language === 'both' && category.name_lo && (
                <p className="text-xl text-gray-600 mt-1">{category.name_lo}</p>
              )}
            </div>
            
            {/* Menu Items Grid */}
            <div className="grid gap-4">
              {category.menu_items.map((item: any) => (
                <MenuItem 
                  key={item.id} 
                  item={item} 
                  language={restaurant.language}
                  primaryColor={restaurant.primary_color}
                />
              ))}
            </div>
          </section>
        ))}
      </main>
      
      {/* Footer */}
      <footer className="bg-white border-t py-6 mt-12">
        <div className="max-w-4xl mx-auto px-4 text-center text-gray-600 text-sm">
          <p>Powered by Restaurant SaaS 🍜</p>
        </div>
      </footer>
    </div>
  )
}

function MenuItem({ item, language, primaryColor }: any) {
  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-4 flex gap-4">
      {/* Item Image (if exists) */}
      {item.image_url && (
        <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
          <Image
            src={item.image_url}
            alt={item.name}
            fill
            className="object-cover"
          />
        </div>
      )}
      
      {/* Item Content */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1">
            {/* Name */}
            <h3 className="font-semibold text-lg text-gray-900 flex items-center gap-2">
              {item.name}
              {item.is_featured && (
                <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-full">
                  ⭐ Popular
                </span>
              )}
            </h3>
            
            {/* Lao Name */}
            {language === 'both' && item.name_lo && (
              <p className="text-sm text-gray-600 mt-0.5">{item.name_lo}</p>
            )}
            
            {/* Description */}
            {item.description && (
              <p className="text-sm text-gray-600 mt-2">{item.description}</p>
            )}
            
            {/* Tags & Spicy Level */}
            <div className="flex flex-wrap gap-2 mt-3">
              {item.tags?.map((tag: string) => (
                <span 
                  key={tag}
                  className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                >
                  {tag}
                </span>
              ))}
              
              {item.spicy_level > 0 && (
                <span className="text-sm">
                  {'🌶️'.repeat(item.spicy_level)}
                </span>
              )}
            </div>
          </div>
          
          {/* Price */}
          <div className="text-right flex-shrink-0">
            <p 
              className="text-xl font-bold"
              style={{ color: primaryColor }}
            >
              {item.price.toLocaleString()} ₭
            </p>
            {item.original_price && (
              <p className="text-sm text-gray-400 line-through">
                {item.original_price.toLocaleString()} ₭
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}