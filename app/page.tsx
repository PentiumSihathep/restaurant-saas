import { supabase } from '@/lib/supabase/client'

export default async function Home() {
  // Test database connection
  const { data, error } = await supabase
    .from('restaurants')
    .select('*')
    .limit(1)
  
  return (
    <main className="min-h-screen p-8 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-2 text-gray-900">
          Restaurant SaaS Platform 🍜
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Digital menus & reservations for Lao restaurants
        </p>
        
        {/* Connection Test */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="font-semibold text-lg mb-3 flex items-center gap-2">
            🔌 Database Connection Test
          </h2>
          {error ? (
            <div className="bg-red-50 border border-red-200 rounded p-4">
              <p className="text-red-700 font-mono text-sm">❌ Error: {error.message}</p>
            </div>
          ) : (
            <div className="bg-green-50 border border-green-200 rounded p-4">
              <p className="text-green-700 font-semibold">✅ Connected successfully!</p>
              <p className="text-green-600 text-sm mt-1">Supabase is ready to go</p>
            </div>
          )}
        </div>

        {/* Project Status */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-semibold mb-4 text-gray-900">
            ✅ Setup Complete!
          </h2>
          
          <div className="space-y-3">
            <StatusItem done text="Next.js + TypeScript + Tailwind" />
            <StatusItem done text="Supabase connected" />
            <StatusItem done text="Database tables created (7 tables)" />
            <StatusItem done text="TypeScript types defined" />
            <StatusItem done text="Project structure ready" />
          </div>

          <div className="mt-8 pt-6 border-t">
            <h3 className="text-xl font-semibold mb-3 text-gray-900">
              🚀 Next Steps:
            </h3>
            <ol className="space-y-2 text-gray-700">
              <li className="flex gap-2">
                <span className="font-semibold">1.</span>
                <span>Create demo restaurant with sample menu</span>
              </li>
              <li className="flex gap-2">
                <span className="font-semibold">2.</span>
                <span>Build beautiful menu display component</span>
              </li>
              <li className="flex gap-2">
                <span className="font-semibold">3.</span>
                <span>Create admin dashboard</span>
              </li>
              <li className="flex gap-2">
                <span className="font-semibold">4.</span>
                <span>Add QR code generator</span>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </main>
  )
}

function StatusItem({ done, text }: { done: boolean; text: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
        done ? 'bg-green-500' : 'bg-gray-300'
      }`}>
        {done && <span className="text-white text-sm">✓</span>}
      </div>
      <span className={done ? 'text-gray-900' : 'text-gray-500'}>{text}</span>
    </div>
  )
}