// Farm Data Types
export interface Animal {
  id: string;
  name: string;
  tagId: string;
  type: "cow" | "buffalo" | "goat" | "sheep";
  breed: string;
  gender: "male" | "female";
  birthDate: string;
  age: number;
  weight: number;
  healthStatus: "healthy" | "sick" | "recovering" | "critical";
  milkProducing: boolean;
  dailyMilkYield: number;
  isPregnant: boolean;
  pregnancyDueDate?: string;
  lastVaccinationDate?: string;
  nextVaccinationDate?: string;
  purchaseDate: string;
  purchasePrice: number;
  imageUrl?: string;
  qrCode: string;
  notes?: string;
}

export interface MilkRecord {
  id: string;
  animalId: string;
  animalName: string;
  date: string;
  session: "morning" | "evening";
  quantity: number;
  quality: "A" | "B" | "C";
  fat: number;
  protein: number;
  recordedBy: string;
}

export interface VaccinationRecord {
  id: string;
  animalId: string;
  animalName: string;
  vaccineName: string;
  dateAdministered: string;
  nextDueDate: string;
  veterinarian: string;
  batchNumber: string;
  notes?: string;
}

export interface MedicineRecord {
  id: string;
  animalId: string;
  animalName: string;
  medicineName: string;
  dosage: string;
  frequency: string;
  startDate: string;
  endDate: string;
  prescribedBy: string;
  condition: string;
  notes?: string;
}

export interface Worker {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  shift: "morning" | "evening" | "night";
  salary: number;
  joiningDate: string;
  status: "active" | "on-leave" | "terminated";
  avatar?: string;
  performance: number;
}

export interface FeedingSchedule {
  id: string;
  animalType: string;
  feedType: string;
  quantity: number;
  unit: string;
  time: string;
  frequency: string;
  notes?: string;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  items: OrderItem[];
  totalAmount: number;
  status: "pending" | "confirmed" | "processing" | "delivered" | "cancelled";
  paymentStatus: "pending" | "paid" | "failed";
  paymentMethod: "cash" | "card" | "upi" | "bank";
  deliveryAddress: string;
  deliveryDate: string;
  createdAt: string;
}

export interface OrderItem {
  id: string;
  productName: string;
  quantity: number;
  unit: string;
  pricePerUnit: number;
  total: number;
}

export interface Delivery {
  id: string;
  orderId: string;
  customerName: string;
  address: string;
  scheduledTime: string;
  status: "pending" | "in-transit" | "delivered" | "failed";
  driverId: string;
  driverName: string;
  vehicleNumber: string;
  routeId: string;
  estimatedArrival: string;
  actualArrival?: string;
  notes?: string;
}

export interface Notification {
  id: string;
  type: "info" | "warning" | "success" | "error";
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  actionUrl?: string;
}

export interface DashboardStats {
  totalAnimals: number;
  totalCows: number;
  totalBuffaloes: number;
  totalGoats: number;
  totalSheep: number;
  milkProducingAnimals: number;
  nonMilkProducingAnimals: number;
  healthyAnimals: number;
  sickAnimals: number;
  vaccinatedAnimals: number;
  pregnantAnimals: number;
  dailyMilkProduction: number;
  weeklyMilkProduction: number;
  monthlyMilkProduction: number;
  totalRevenue: number;
  monthlyRevenue: number;
  pendingOrders: number;
  completedOrders: number;
  activeWorkers: number;
  pendingDeliveries: number;
}

export interface AIInsight {
  id: string;
  type: "health" | "production" | "feeding" | "revenue" | "alert";
  title: string;
  description: string;
  severity: "low" | "medium" | "high";
  actionRequired: boolean;
  suggestedAction?: string;
  createdAt: string;
}

export interface ChartData {
  name: string;
  value: number;
  [key: string]: string | number;
}
