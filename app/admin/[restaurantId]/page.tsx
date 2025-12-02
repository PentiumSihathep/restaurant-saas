import { supabase } from '@/lib/supabase/client'
import Link from 'next/link'

interface PageProps {
  params: Promise<{
    restaurantId: string
  }>
}

export default async function AdminDashboard({ params }: PageProps) {
  const { restaurantId } = await params

  const { data: restaurant } = await supabase
    .from('restaurants')
    .select('*')
    .eq('id', restaurantId)
    .single()

  if (!restaurant) {
    return <div className="p-8">Restaurant not found</div>
  }

  const { count: itemCount } = await supabase
    .from('menu_items')
    .select('*', { count: 'exact', head: true })
    .eq('restaurant_id', restaurantId)

  const { count: categoryCount } = await supabase
    .from('categories')
    .select('*', { count: 'exact', head: true })
    .eq('restaurant_id', restaurantId)

  const { count: orderCount } = await supabase
    .from('orders')
    .select('*', { count: 'exact', head: true })
    .eq('restaurant_id', restaurantId)

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{restaurant.name}</h1>
            <p className="text-sm text-gray-600">Admin Dashboard</p>
          </div>
          
          <div className="flex gap-4">
            <Link
              href={`/${restaurant.slug}`}
              target="_blank"
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              👁️ View Menu
            </Link>
            <Link
              href="/admin/login"
              className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
            >
              Logout
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard title="Menu Items" value={itemCount || 0} icon="🍽️" color="blue" />
          <StatCard title="Categories" value={categoryCount || 0} icon="📁" color="green" />
          <StatCard title="Orders" value={orderCount || 0} icon="🛒" color="purple" />
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <ActionButton
          href={`/admin/${restaurantId}/qr`}
          icon="📱"
          title="QR Code"
          description="Generate printable QR codes"
          />
            <ActionButton
              href={`/admin/${restaurantId}/menu`}
              icon="📝"
              title="Manage Menu"
              description="Add, edit, or remove items"
            />
            <ActionButton
              href={`/admin/${restaurantId}/categories`}
              icon="📂"
              title="Categories"
              description="Organize your menu"
            />
            <ActionButton
              href={`/admin/${restaurantId}/orders`}
              icon="📦"
              title="Orders"
              description="View and manage orders"
            />
            <ActionButton
              href={`/admin/${restaurantId}/settings`}
              icon="⚙️"
              title="Settings"
              description="Restaurant info & theme"
            />
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Restaurant Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InfoRow label="Name" value={restaurant.name} />
            <InfoRow label="Phone" value={restaurant.phone} />
            <InfoRow label="Address" value={restaurant.address} />
            <InfoRow label="Package" value={restaurant.package_tier} />
            <InfoRow label="Status" value={restaurant.status} />
            <InfoRow 
              label="Menu URL" 
              value={
                <Link 
                  href={`/${restaurant.slug}`}
                  target="_blank"
                  className="text-blue-600 hover:underline"
                >
                  /{restaurant.slug}
                </Link>
              } 
            />
          </div>
        </div>
      </main>
    </div>
  )
}

function StatCard({ title, value, icon, color }: any) {
  const colors = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    purple: 'bg-purple-50 text-purple-600',
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
        </div>
        <div className={`text-4xl ${colors[color as keyof typeof colors]}`}>{icon}</div>
      </div>
    </div>
  )
}

function ActionButton({ href, icon, title, description }: any) {
  return (
    <Link
      href={href}
      className="block p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-md transition-all"
    >
      <div className="text-3xl mb-2">{icon}</div>
      <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </Link>
  )
}

function InfoRow({ label, value }: any) {
  return (
    <div className="flex flex-col">
      <span className="text-sm text-gray-600 mb-1">{label}</span>
      <span className="font-medium text-gray-900">{value || 'Not set'}</span>
    </div>
  )
}