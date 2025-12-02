import { supabase } from '@/lib/supabase/client'
import Link from 'next/link'
import QRCodeGenerator from './QRCodeGenerator'

interface PageProps {
  params: Promise<{
    restaurantId: string
  }>
}

export default async function QRCodePage({ params }: PageProps) {
  const { restaurantId } = await params

  const { data: restaurant } = await supabase
    .from('restaurants')
    .select('*')
    .eq('id', restaurantId)
    .single()

  if (!restaurant) {
    return <div className="p-8">Restaurant not found</div>
  }

  // Build the full menu URL
  const menuUrl = `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/${restaurant.slug}`

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link
              href={`/admin/${restaurantId}`}
              className="text-gray-600 hover:text-gray-900"
            >
              ← Back
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">QR Code Generator</h1>
              <p className="text-sm text-gray-600">{restaurant.name}</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Instructions */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
          <h2 className="text-lg font-semibold text-blue-900 mb-2">
            📱 How to Use Your QR Code
          </h2>
          <ol className="text-sm text-blue-800 space-y-2 list-decimal list-inside">
            <li>Download the QR code image below</li>
            <li>Print it or display it digitally</li>
            <li>Place it on tables, menus, or at the entrance</li>
            <li>Customers scan with their phone camera to see your menu!</li>
          </ol>
        </div>

        {/* QR Code Generator Component */}
        <QRCodeGenerator 
          menuUrl={menuUrl}
          restaurantName={restaurant.name}
          restaurantNameLao={restaurant.name_lo}
        />

        {/* Menu Preview Link */}
        <div className="mt-8 bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            Menu Link
          </h3>
          <div className="flex items-center gap-3">
            <code className="flex-1 px-4 py-2 bg-gray-50 rounded text-sm text-gray-700 border">
              {menuUrl}
            </code>
            <Link
              href={`/${restaurant.slug}`}
              target="_blank"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap"
            >
              Preview Menu
            </Link>
          </div>
        </div>

        {/* Tips */}
        <div className="mt-8 bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            💡 Pro Tips
          </h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex gap-2">
              <span>✓</span>
              <span>Print QR codes at least 2x2 inches (5x5 cm) for easy scanning</span>
            </li>
            <li className="flex gap-2">
              <span>✓</span>
              <span>Place QR codes at eye level or on tables where customers sit</span>
            </li>
            <li className="flex gap-2">
              <span>✓</span>
              <span>Laminate printed QR codes to protect from spills and wear</span>
            </li>
            <li className="flex gap-2">
              <span>✓</span>
              <span>Test the QR code with different phones before printing many copies</span>
            </li>
          </ul>
        </div>
      </main>
    </div>
  )
}