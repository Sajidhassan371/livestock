import { 
  Animal, 
  MilkRecord, 
  VaccinationRecord, 
  Worker, 
  Order, 
  Delivery, 
  DashboardStats, 
  AIInsight,
  Notification,
  FeedingSchedule,
  MedicineRecord
} from "./types";

// Generate mock animals
export const mockAnimals: Animal[] = [
  {
    id: "ANM-001",
    name: "Bella",
    tagId: "TAG-001",
    type: "cow",
    breed: "Holstein Friesian",
    gender: "female",
    birthDate: "2020-03-15",
    age: 4,
    weight: 550,
    healthStatus: "healthy",
    milkProducing: true,
    dailyMilkYield: 28,
    isPregnant: false,
    lastVaccinationDate: "2024-01-15",
    nextVaccinationDate: "2024-07-15",
    purchaseDate: "2020-06-01",
    purchasePrice: 85000,
    imageUrl: "/animals/cow-1.jpg",
    qrCode: "QR-ANM-001",
    notes: "High yielding cow, excellent health record"
  },
  {
    id: "ANM-002",
    name: "Daisy",
    tagId: "TAG-002",
    type: "cow",
    breed: "Jersey",
    gender: "female",
    birthDate: "2019-07-22",
    age: 5,
    weight: 480,
    healthStatus: "healthy",
    milkProducing: true,
    dailyMilkYield: 22,
    isPregnant: true,
    pregnancyDueDate: "2024-08-20",
    lastVaccinationDate: "2024-02-10",
    nextVaccinationDate: "2024-08-10",
    purchaseDate: "2019-10-01",
    purchasePrice: 75000,
    imageUrl: "/animals/cow-2.jpg",
    qrCode: "QR-ANM-002",
    notes: "Pregnant, due in August"
  },
  {
    id: "ANM-003",
    name: "Thunder",
    tagId: "TAG-003",
    type: "buffalo",
    breed: "Murrah",
    gender: "female",
    birthDate: "2021-01-10",
    age: 3,
    weight: 620,
    healthStatus: "healthy",
    milkProducing: true,
    dailyMilkYield: 18,
    isPregnant: false,
    lastVaccinationDate: "2024-01-20",
    nextVaccinationDate: "2024-07-20",
    purchaseDate: "2021-04-15",
    purchasePrice: 95000,
    imageUrl: "/animals/buffalo-1.jpg",
    qrCode: "QR-ANM-003",
    notes: "Premium Murrah buffalo"
  },
  {
    id: "ANM-004",
    name: "Shadow",
    tagId: "TAG-004",
    type: "buffalo",
    breed: "Nili-Ravi",
    gender: "female",
    birthDate: "2020-09-05",
    age: 4,
    weight: 590,
    healthStatus: "sick",
    milkProducing: false,
    dailyMilkYield: 0,
    isPregnant: false,
    lastVaccinationDate: "2023-12-15",
    nextVaccinationDate: "2024-06-15",
    purchaseDate: "2021-01-10",
    purchasePrice: 88000,
    imageUrl: "/animals/buffalo-2.jpg",
    qrCode: "QR-ANM-004",
    notes: "Under treatment for mastitis"
  },
  {
    id: "ANM-005",
    name: "Snowball",
    tagId: "TAG-005",
    type: "goat",
    breed: "Jamunapari",
    gender: "female",
    birthDate: "2022-04-18",
    age: 2,
    weight: 45,
    healthStatus: "healthy",
    milkProducing: true,
    dailyMilkYield: 3,
    isPregnant: false,
    lastVaccinationDate: "2024-03-01",
    nextVaccinationDate: "2024-09-01",
    purchaseDate: "2022-07-20",
    purchasePrice: 15000,
    imageUrl: "/animals/goat-1.jpg",
    qrCode: "QR-ANM-005",
    notes: "Good milk quality"
  },
  {
    id: "ANM-006",
    name: "Rocky",
    tagId: "TAG-006",
    type: "goat",
    breed: "Beetal",
    gender: "male",
    birthDate: "2021-11-30",
    age: 2,
    weight: 55,
    healthStatus: "healthy",
    milkProducing: false,
    dailyMilkYield: 0,
    isPregnant: false,
    lastVaccinationDate: "2024-02-15",
    nextVaccinationDate: "2024-08-15",
    purchaseDate: "2022-03-10",
    purchasePrice: 18000,
    imageUrl: "/animals/goat-2.jpg",
    qrCode: "QR-ANM-006",
    notes: "Breeding male"
  },
  {
    id: "ANM-007",
    name: "Cotton",
    tagId: "TAG-007",
    type: "sheep",
    breed: "Merino",
    gender: "female",
    birthDate: "2022-06-12",
    age: 2,
    weight: 40,
    healthStatus: "healthy",
    milkProducing: false,
    dailyMilkYield: 0,
    isPregnant: true,
    pregnancyDueDate: "2024-07-15",
    lastVaccinationDate: "2024-01-25",
    nextVaccinationDate: "2024-07-25",
    purchaseDate: "2022-09-01",
    purchasePrice: 12000,
    imageUrl: "/animals/sheep-1.jpg",
    qrCode: "QR-ANM-007",
    notes: "Pregnant, expecting twins"
  },
  {
    id: "ANM-008",
    name: "Woolly",
    tagId: "TAG-008",
    type: "sheep",
    breed: "Dorper",
    gender: "male",
    birthDate: "2021-08-25",
    age: 3,
    weight: 52,
    healthStatus: "recovering",
    milkProducing: false,
    dailyMilkYield: 0,
    isPregnant: false,
    lastVaccinationDate: "2024-02-20",
    nextVaccinationDate: "2024-08-20",
    purchaseDate: "2022-01-15",
    purchasePrice: 14000,
    imageUrl: "/animals/sheep-2.jpg",
    qrCode: "QR-ANM-008",
    notes: "Recovering from minor injury"
  },
];

// Generate mock milk records
export const mockMilkRecords: MilkRecord[] = [
  { id: "MLK-001", animalId: "ANM-001", animalName: "Bella", date: "2024-05-18", session: "morning", quantity: 14, quality: "A", fat: 4.2, protein: 3.4, recordedBy: "Mike Johnson" },
  { id: "MLK-002", animalId: "ANM-001", animalName: "Bella", date: "2024-05-18", session: "evening", quantity: 14, quality: "A", fat: 4.1, protein: 3.3, recordedBy: "Mike Johnson" },
  { id: "MLK-003", animalId: "ANM-002", animalName: "Daisy", date: "2024-05-18", session: "morning", quantity: 11, quality: "A", fat: 5.0, protein: 3.8, recordedBy: "Mike Johnson" },
  { id: "MLK-004", animalId: "ANM-002", animalName: "Daisy", date: "2024-05-18", session: "evening", quantity: 11, quality: "A", fat: 4.9, protein: 3.7, recordedBy: "Mike Johnson" },
  { id: "MLK-005", animalId: "ANM-003", animalName: "Thunder", date: "2024-05-18", session: "morning", quantity: 9, quality: "A", fat: 7.2, protein: 4.1, recordedBy: "Mike Johnson" },
  { id: "MLK-006", animalId: "ANM-003", animalName: "Thunder", date: "2024-05-18", session: "evening", quantity: 9, quality: "A", fat: 7.0, protein: 4.0, recordedBy: "Mike Johnson" },
  { id: "MLK-007", animalId: "ANM-005", animalName: "Snowball", date: "2024-05-18", session: "morning", quantity: 1.5, quality: "A", fat: 4.5, protein: 3.2, recordedBy: "Mike Johnson" },
  { id: "MLK-008", animalId: "ANM-005", animalName: "Snowball", date: "2024-05-18", session: "evening", quantity: 1.5, quality: "A", fat: 4.4, protein: 3.1, recordedBy: "Mike Johnson" },
];

// Generate mock vaccination records
export const mockVaccinationRecords: VaccinationRecord[] = [
  { id: "VAC-001", animalId: "ANM-001", animalName: "Bella", vaccineName: "FMD Vaccine", dateAdministered: "2024-01-15", nextDueDate: "2024-07-15", veterinarian: "Dr. Smith", batchNumber: "FMD-2024-001", notes: "Annual booster" },
  { id: "VAC-002", animalId: "ANM-002", animalName: "Daisy", vaccineName: "Brucellosis Vaccine", dateAdministered: "2024-02-10", nextDueDate: "2024-08-10", veterinarian: "Dr. Smith", batchNumber: "BRU-2024-001", notes: "Routine vaccination" },
  { id: "VAC-003", animalId: "ANM-003", animalName: "Thunder", vaccineName: "HS Vaccine", dateAdministered: "2024-01-20", nextDueDate: "2024-07-20", veterinarian: "Dr. Johnson", batchNumber: "HS-2024-001", notes: "Pre-monsoon vaccination" },
  { id: "VAC-004", animalId: "ANM-005", animalName: "Snowball", vaccineName: "PPR Vaccine", dateAdministered: "2024-03-01", nextDueDate: "2024-09-01", veterinarian: "Dr. Johnson", batchNumber: "PPR-2024-001", notes: "First dose" },
];

// Generate mock medicine records
export const mockMedicineRecords: MedicineRecord[] = [
  { id: "MED-001", animalId: "ANM-004", animalName: "Shadow", medicineName: "Ceftriaxone", dosage: "20ml", frequency: "Twice daily", startDate: "2024-05-15", endDate: "2024-05-22", prescribedBy: "Dr. Smith", condition: "Mastitis", notes: "Complete the course" },
  { id: "MED-002", animalId: "ANM-008", animalName: "Woolly", medicineName: "Meloxicam", dosage: "5ml", frequency: "Once daily", startDate: "2024-05-10", endDate: "2024-05-17", prescribedBy: "Dr. Johnson", condition: "Minor injury", notes: "Anti-inflammatory" },
];

// Generate mock workers
export const mockWorkers: Worker[] = [
  { id: "WRK-001", name: "Mike Johnson", email: "mike@farmvista.com", phone: "+1-555-0101", role: "Farm Supervisor", department: "Operations", shift: "morning", salary: 45000, joiningDate: "2020-01-15", status: "active", performance: 95, avatar: "/workers/mike.jpg" },
  { id: "WRK-002", name: "Sarah Williams", email: "sarah@farmvista.com", phone: "+1-555-0102", role: "Veterinary Assistant", department: "Health", shift: "morning", salary: 38000, joiningDate: "2021-03-20", status: "active", performance: 92, avatar: "/workers/sarah.jpg" },
  { id: "WRK-003", name: "David Chen", email: "david@farmvista.com", phone: "+1-555-0103", role: "Milking Operator", department: "Production", shift: "morning", salary: 32000, joiningDate: "2022-06-10", status: "active", performance: 88, avatar: "/workers/david.jpg" },
  { id: "WRK-004", name: "Emily Brown", email: "emily@farmvista.com", phone: "+1-555-0104", role: "Delivery Driver", department: "Logistics", shift: "morning", salary: 35000, joiningDate: "2021-09-05", status: "active", performance: 90, avatar: "/workers/emily.jpg" },
  { id: "WRK-005", name: "James Wilson", email: "james@farmvista.com", phone: "+1-555-0105", role: "Feed Manager", department: "Nutrition", shift: "evening", salary: 36000, joiningDate: "2022-01-10", status: "on-leave", performance: 85, avatar: "/workers/james.jpg" },
];

// Generate mock orders
export const mockOrders: Order[] = [
  { id: "ORD-001", customerId: "CUS-001", customerName: "Green Valley Restaurant", customerPhone: "+1-555-1001", items: [{ id: "ITM-001", productName: "Fresh Cow Milk", quantity: 50, unit: "liters", pricePerUnit: 65, total: 3250 }], totalAmount: 3250, status: "delivered", paymentStatus: "paid", paymentMethod: "bank", deliveryAddress: "123 Main St, Downtown", deliveryDate: "2024-05-18", createdAt: "2024-05-17" },
  { id: "ORD-002", customerId: "CUS-002", customerName: "Sunrise Bakery", customerPhone: "+1-555-1002", items: [{ id: "ITM-002", productName: "Buffalo Milk", quantity: 30, unit: "liters", pricePerUnit: 85, total: 2550 }], totalAmount: 2550, status: "processing", paymentStatus: "paid", paymentMethod: "upi", deliveryAddress: "456 Oak Ave, Eastside", deliveryDate: "2024-05-19", createdAt: "2024-05-18" },
  { id: "ORD-003", customerId: "CUS-003", customerName: "Happy Homes Society", customerPhone: "+1-555-1003", items: [{ id: "ITM-003", productName: "Fresh Cow Milk", quantity: 100, unit: "liters", pricePerUnit: 60, total: 6000 }, { id: "ITM-004", productName: "Goat Milk", quantity: 20, unit: "liters", pricePerUnit: 120, total: 2400 }], totalAmount: 8400, status: "confirmed", paymentStatus: "pending", paymentMethod: "cash", deliveryAddress: "789 Park Rd, Westend", deliveryDate: "2024-05-19", createdAt: "2024-05-18" },
  { id: "ORD-004", customerId: "CUS-004", customerName: "City Hospital", customerPhone: "+1-555-1004", items: [{ id: "ITM-005", productName: "Fresh Cow Milk", quantity: 200, unit: "liters", pricePerUnit: 58, total: 11600 }], totalAmount: 11600, status: "pending", paymentStatus: "pending", paymentMethod: "bank", deliveryAddress: "321 Health Blvd, Central", deliveryDate: "2024-05-20", createdAt: "2024-05-18" },
];

// Generate mock deliveries
export const mockDeliveries: Delivery[] = [
  { id: "DEL-001", orderId: "ORD-001", customerName: "Green Valley Restaurant", address: "123 Main St, Downtown", scheduledTime: "2024-05-18T06:00:00", status: "delivered", driverId: "WRK-004", driverName: "Emily Brown", vehicleNumber: "FV-1234", routeId: "RT-001", estimatedArrival: "2024-05-18T06:30:00", actualArrival: "2024-05-18T06:25:00" },
  { id: "DEL-002", orderId: "ORD-002", customerName: "Sunrise Bakery", address: "456 Oak Ave, Eastside", scheduledTime: "2024-05-19T05:30:00", status: "in-transit", driverId: "WRK-004", driverName: "Emily Brown", vehicleNumber: "FV-1234", routeId: "RT-002", estimatedArrival: "2024-05-19T06:00:00" },
  { id: "DEL-003", orderId: "ORD-003", customerName: "Happy Homes Society", address: "789 Park Rd, Westend", scheduledTime: "2024-05-19T07:00:00", status: "pending", driverId: "WRK-004", driverName: "Emily Brown", vehicleNumber: "FV-1234", routeId: "RT-002", estimatedArrival: "2024-05-19T07:30:00" },
];

// Generate mock feeding schedules
export const mockFeedingSchedules: FeedingSchedule[] = [
  { id: "FED-001", animalType: "Cow", feedType: "Green Fodder", quantity: 25, unit: "kg", time: "06:00", frequency: "Daily", notes: "Fresh cut grass" },
  { id: "FED-002", animalType: "Cow", feedType: "Concentrate Feed", quantity: 4, unit: "kg", time: "08:00", frequency: "Daily", notes: "Mixed with minerals" },
  { id: "FED-003", animalType: "Buffalo", feedType: "Green Fodder", quantity: 30, unit: "kg", time: "06:00", frequency: "Daily" },
  { id: "FED-004", animalType: "Buffalo", feedType: "Dry Fodder", quantity: 10, unit: "kg", time: "14:00", frequency: "Daily" },
  { id: "FED-005", animalType: "Goat", feedType: "Mixed Feed", quantity: 2, unit: "kg", time: "07:00", frequency: "Daily" },
  { id: "FED-006", animalType: "Sheep", feedType: "Grazing", quantity: 4, unit: "hours", time: "08:00", frequency: "Daily", notes: "Supervised grazing" },
];

// Generate mock notifications
export const mockNotifications: Notification[] = [
  { id: "NOT-001", type: "warning", title: "Vaccination Due", message: "5 animals have vaccinations due this week", read: false, createdAt: "2024-05-18T08:00:00", actionUrl: "/dashboard/vaccines" },
  { id: "NOT-002", type: "error", title: "Health Alert", message: "Shadow (Buffalo) requires immediate attention", read: false, createdAt: "2024-05-18T07:30:00", actionUrl: "/dashboard/animals/ANM-004" },
  { id: "NOT-003", type: "success", title: "Delivery Complete", message: "Order ORD-001 delivered successfully", read: true, createdAt: "2024-05-18T06:30:00", actionUrl: "/dashboard/orders/ORD-001" },
  { id: "NOT-004", type: "info", title: "New Order", message: "New order received from City Hospital", read: false, createdAt: "2024-05-18T09:00:00", actionUrl: "/dashboard/orders/ORD-004" },
  { id: "NOT-005", type: "warning", title: "Low Stock Alert", message: "Concentrate feed stock running low", read: false, createdAt: "2024-05-17T16:00:00", actionUrl: "/dashboard/inventory" },
];

// Generate mock dashboard stats
export const mockDashboardStats: DashboardStats = {
  totalAnimals: 8,
  totalCows: 2,
  totalBuffaloes: 2,
  totalGoats: 2,
  totalSheep: 2,
  milkProducingAnimals: 4,
  nonMilkProducingAnimals: 4,
  healthyAnimals: 6,
  sickAnimals: 1,
  vaccinatedAnimals: 8,
  pregnantAnimals: 2,
  dailyMilkProduction: 71,
  weeklyMilkProduction: 497,
  monthlyMilkProduction: 2130,
  totalRevenue: 1250000,
  monthlyRevenue: 125000,
  pendingOrders: 2,
  completedOrders: 156,
  activeWorkers: 4,
  pendingDeliveries: 2,
};

// Generate mock AI insights
export const mockAIInsights: AIInsight[] = [
  { id: "AI-001", type: "production", title: "Milk Production Trending Up", description: "Overall milk production has increased by 8% compared to last month. Bella and Thunder are top performers.", severity: "low", actionRequired: false, createdAt: "2024-05-18T08:00:00" },
  { id: "AI-002", type: "health", title: "Predicted Health Risk", description: "Based on patterns, Daisy may be at risk of calcium deficiency post-calving. Consider preventive supplements.", severity: "medium", actionRequired: true, suggestedAction: "Schedule vet consultation and prepare calcium supplements", createdAt: "2024-05-18T07:00:00" },
  { id: "AI-003", type: "feeding", title: "Feeding Optimization", description: "Analysis suggests reducing concentrate feed by 5% for non-pregnant animals to optimize costs without affecting production.", severity: "low", actionRequired: false, suggestedAction: "Review feeding schedule with nutrition team", createdAt: "2024-05-17T16:00:00" },
  { id: "AI-004", type: "alert", title: "Weather Impact Alert", description: "Temperature drop expected next week. Recommend preparing shelter arrangements for young animals.", severity: "high", actionRequired: true, suggestedAction: "Check and prepare shelter, arrange heating if needed", createdAt: "2024-05-18T09:00:00" },
  { id: "AI-005", type: "revenue", title: "Revenue Forecast", description: "Based on current trends, expected revenue for June is projected to be 15% higher than May.", severity: "low", actionRequired: false, createdAt: "2024-05-18T06:00:00" },
];

// Chart data for analytics
export const milkProductionChartData = [
  { name: "Mon", cow: 56, buffalo: 36, goat: 6 },
  { name: "Tue", cow: 58, buffalo: 38, goat: 6 },
  { name: "Wed", cow: 54, buffalo: 35, goat: 5 },
  { name: "Thu", cow: 60, buffalo: 40, goat: 7 },
  { name: "Fri", cow: 57, buffalo: 37, goat: 6 },
  { name: "Sat", cow: 55, buffalo: 36, goat: 6 },
  { name: "Sun", cow: 50, buffalo: 34, goat: 5 },
];

export const revenueChartData = [
  { name: "Jan", revenue: 95000 },
  { name: "Feb", revenue: 102000 },
  { name: "Mar", revenue: 98000 },
  { name: "Apr", revenue: 115000 },
  { name: "May", revenue: 125000 },
  { name: "Jun", revenue: 0 },
];

export const animalDistributionData = [
  { name: "Cows", value: 2, color: "#10b981" },
  { name: "Buffaloes", value: 2, color: "#0ea5e9" },
  { name: "Goats", value: 2, color: "#f59e0b" },
  { name: "Sheep", value: 2, color: "#8b5cf6" },
];

export const healthStatusData = [
  { name: "Healthy", value: 6, color: "#10b981" },
  { name: "Sick", value: 1, color: "#ef4444" },
  { name: "Recovering", value: 1, color: "#f59e0b" },
];
