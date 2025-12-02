export interface Restaurant {
  id: string
  slug: string
  name: string
  name_lo?: string
  email?: string
  phone?: string
  address?: string
  
  // Branding
  logo_url?: string
  cover_image_url?: string
  primary_color: string
  secondary_color: string
  
  // Settings
  theme: 'modern' | 'traditional' | 'minimal'
  language: 'en' | 'lo' | 'both'
  currency: string
  timezone: string
  
  // Business
  opening_hours?: Record<string, string>
  description?: string
  description_lo?: string
  
  // Subscription
  package_tier: 'basic' | 'standard' | 'premium'
  monthly_fee: number
  setup_fee: number
  status: 'active' | 'suspended' | 'cancelled'
  trial_ends_at?: string
  
  // Social
  facebook_url?: string
  instagram_url?: string
  website_url?: string
  
  // Features
  features: {
    online_ordering: boolean
    reservations: boolean
    analytics: boolean
  }
  
  created_at: string
  updated_at: string
}

export interface Category {
  id: string
  restaurant_id: string
  name: string
  name_lo?: string
  description?: string
  display_order: number
  is_active: boolean
  created_at: string
}

export interface MenuItem {
  id: string
  restaurant_id: string
  category_id?: string
  
  // Basic info
  name: string
  name_lo?: string
  description?: string
  description_lo?: string
  
  // Pricing
  price: number
  original_price?: number
  
  // Media
  image_url?: string
  gallery_urls?: string[]
  
  // Options
  has_variants: boolean
  variants?: Array<{
    name: string
    price: number
  }>
  
  // Tags
  tags?: string[]
  dietary_info?: string[]
  spicy_level?: number
  
  // Availability
  is_active: boolean
  is_available: boolean
  available_days?: string[]
  available_times?: string
  
  // Display
  display_order: number
  is_featured: boolean
  
  created_at: string
  updated_at: string
}

export interface Order {
  id: string
  restaurant_id: string
  order_number: string
  
  // Customer
  customer_name: string
  customer_phone: string
  customer_email?: string
  
  // Order details
  items: Array<{
    item_id: string
    name: string
    price: number
    quantity: number
    variants?: any
  }>
  subtotal: number
  tax: number
  delivery_fee: number
  total: number
  
  // Delivery
  order_type?: 'delivery' | 'pickup' | 'dine-in'
  delivery_address?: string
  delivery_notes?: string
  
  // Status
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'completed' | 'cancelled'
  payment_status: 'unpaid' | 'paid'
  payment_method?: 'cash' | 'bank_transfer' | 'card'
  
  notes?: string
  
  created_at: string
  confirmed_at?: string
  completed_at?: string
}

export interface Reservation {
  id: string
  restaurant_id: string
  
  customer_name: string
  customer_phone: string
  customer_email?: string
  
  party_size: number
  reservation_date: string
  reservation_time: string
  table_number?: string
  
  status: 'pending' | 'confirmed' | 'seated' | 'completed' | 'cancelled' | 'no-show'
  
  special_requests?: string
  internal_notes?: string
  
  created_at: string
  updated_at: string
}