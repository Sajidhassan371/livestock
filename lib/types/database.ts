export type AnimalType = 'cow' | 'buffalo' | 'goat'
export type HealthStatus = 'healthy' | 'sick' | 'recovering' | 'quarantine'
export type OrderStatus = 'pending' | 'processing' | 'delivered' | 'cancelled'
export type PaymentStatus = 'paid' | 'unpaid' | 'partial'
export type WorkerRole = 'admin' | 'supervisor' | 'milker' | 'feeder' | 'veterinarian' | 'general'
export type NotificationType = 'order' | 'stock' | 'health' | 'general'

export interface Profile {
  id: string
  full_name: string | null
  role: WorkerRole
  created_at: string
  updated_at: string
}

export interface Animal {
  id: string
  tag_number: string
  name: string | null
  animal_type: AnimalType
  age_months: number
  health_status: HealthStatus
  weight_kg: number | null
  purchase_date: string | null
  notes: string | null
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface MilkProduction {
  id: string
  animal_id: string
  production_date: string
  morning_yield: number
  evening_yield: number
  total_yield: number
  quality_grade: string | null
  notes: string | null
  recorded_by: string | null
  created_at: string
  animal?: Animal
}

export interface Customer {
  id: string
  name: string
  phone: string | null
  email: string | null
  address: string | null
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Order {
  id: string
  order_number: string
  customer_id: string | null
  customer_name: string | null
  quantity_liters: number
  unit_price: number
  total_amount: number
  order_status: OrderStatus
  order_date: string
  delivery_date: string | null
  delivery_address: string | null
  notes: string | null
  created_at: string
  updated_at: string
  customer?: Customer
}

export interface Transaction {
  id: string
  order_id: string | null
  amount: number
  payment_status: PaymentStatus
  payment_method: string | null
  payment_date: string | null
  reference_number: string | null
  notes: string | null
  created_at: string
  updated_at: string
  order?: Order
}

export interface Worker {
  id: string
  profile_id: string | null
  name: string
  phone: string | null
  email: string | null
  role: WorkerRole
  shift: string | null
  salary: number | null
  hire_date: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface WorkerAssignment {
  id: string
  worker_id: string
  animal_id: string | null
  task_description: string | null
  assigned_date: string
  completed: boolean
  created_at: string
  worker?: Worker
  animal?: Animal
}

export interface Notification {
  id: string
  title: string
  message: string
  notification_type: NotificationType
  is_read: boolean
  target_user_id: string | null
  related_order_id: string | null
  created_at: string
}

export interface DailyMilkStock {
  production_date: string
  total_production: number
  cow_production: number
  buffalo_production: number
  goat_production: number
  animals_milked: number
}

// Dashboard stats type
export interface DashboardStats {
  totalAnimals: number
  healthyAnimals: number
  sickAnimals: number
  todayMilk: number
  avgMilkPerAnimal: number
  pendingOrders: number
  totalRevenue: number
  activeWorkers: number
}
