export interface SensorReading {
  id: string;
  name: string;
  type: 'soil_moisture' | 'humidity' | 'ph' | 'battery';
  value: number;
  unit: string;
  status: 'normal' | 'warning' | 'critical';
  timestamp: Date;
  farmerId: string;
  location: string;
}

export interface Alert {
  id: string;
  message: string;
  severity: 'info' | 'warning' | 'critical';
  timestamp: Date;
  read: boolean;
  sensorId: string;
}

export interface Farmer {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  farmSize: string;
  status: 'active' | 'inactive';
  joinedDate: string;
  sensors: number;
}

export interface ColdStorageUnit {
  id: string;
  name: string;
  status: 'online' | 'offline' | 'maintenance';
  temperature: number;
  targetTemp: number;
  capacity: number;
  used: number;
  productType: string;
}

export interface Booking {
  id: string;
  farmerName: string;
  product: string;
  quantity: number;
  tier: 'pilot' | 'growth' | 'anchor';
  startDate: string;
  endDate: string;
  status: 'pending' | 'confirmed' | 'completed';
  dailyRate: number;
}

export interface Message {
  id: string;
  farmerName: string;
  subject: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export const sensorThresholds = {
  soil_moisture: { min: 30, max: 80, criticalMin: 25, criticalMax: 85 },
  humidity: { min: 40, max: 85, criticalMin: 35, criticalMax: 95 },
  ph: { min: 6.0, max: 6.8, criticalMin: 5.5, criticalMax: 7.5 },
  battery: { min: 20, max: 100, criticalMin: 10, criticalMax: 100 },
};

export const mockFarmers: Farmer[] = [
  { id: '1', name: 'Amina Wanjiku', email: 'amina@farm.co.ke', phone: '+254 712 345 678', location: 'Nakuru', farmSize: '5 acres', status: 'active', joinedDate: '2024-01-15', sensors: 4 },
  { id: '2', name: 'Joseph Ochieng', email: 'joseph@farm.co.ke', phone: '+254 723 456 789', location: 'Kiambu', farmSize: '3 acres', status: 'active', joinedDate: '2024-02-20', sensors: 3 },
  { id: '3', name: 'Grace Muthoni', email: 'grace@farm.co.ke', phone: '+254 734 567 890', location: 'Meru', farmSize: '8 acres', status: 'active', joinedDate: '2024-03-10', sensors: 6 },
  { id: '4', name: 'Peter Kamau', email: 'peter@farm.co.ke', phone: '+254 745 678 901', location: 'Nyandarua', farmSize: '2 acres', status: 'inactive', joinedDate: '2024-04-05', sensors: 2 },
  { id: '5', name: 'Faith Akinyi', email: 'faith@farm.co.ke', phone: '+254 756 789 012', location: 'Kisumu', farmSize: '4 acres', status: 'active', joinedDate: '2024-05-12', sensors: 3 },
];

export const mockColdStorage: ColdStorageUnit[] = [
  { id: '1', name: 'Unit A - Vegetables', status: 'online', temperature: 4.2, targetTemp: 4, capacity: 500, used: 340, productType: 'Vegetables' },
  { id: '2', name: 'Unit B - Fruits', status: 'online', temperature: 8.1, targetTemp: 8, capacity: 400, used: 280, productType: 'Fruits' },
  { id: '3', name: 'Unit C - Dairy', status: 'online', temperature: 2.8, targetTemp: 3, capacity: 300, used: 190, productType: 'Dairy' },
  { id: '4', name: 'Unit D - Meat', status: 'maintenance', temperature: -18.5, targetTemp: -18, capacity: 200, used: 0, productType: 'Meat' },
  { id: '5', name: 'Unit E - Fish', status: 'online', temperature: -20.1, targetTemp: -20, capacity: 250, used: 175, productType: 'Fish' },
];

export const mockBookings: Booking[] = [
  { id: '1', farmerName: 'Amina Wanjiku', product: 'Tomatoes', quantity: 200, tier: 'pilot', startDate: '2025-02-01', endDate: '2025-02-15', status: 'confirmed', dailyRate: 3 },
  { id: '2', farmerName: 'Joseph Ochieng', product: 'Mangoes', quantity: 150, tier: 'growth', startDate: '2025-02-05', endDate: '2025-02-20', status: 'pending', dailyRate: 2.5 },
  { id: '3', farmerName: 'Grace Muthoni', product: 'Milk', quantity: 300, tier: 'anchor', startDate: '2025-01-20', endDate: '2025-02-20', status: 'confirmed', dailyRate: 2 },
];

export const mockMessages: Message[] = [
  { id: '1', farmerName: 'Amina Wanjiku', subject: 'Sensor Alert Query', message: 'I received a soil moisture alert but my crops look fine. Can you check?', timestamp: '2025-02-18 09:30', read: false },
  { id: '2', farmerName: 'Joseph Ochieng', subject: 'Cold Storage Extension', message: 'I would like to extend my booking for another week. Is there availability?', timestamp: '2025-02-17 14:15', read: false },
  { id: '3', farmerName: 'Grace Muthoni', subject: 'New Sensor Request', message: 'I need 2 more pH sensors for my new plot. How do I order?', timestamp: '2025-02-16 11:00', read: true },
  { id: '4', farmerName: 'Faith Akinyi', subject: 'Solar Panel Issue', message: 'My solar panel output seems lower than usual this week.', timestamp: '2025-02-15 16:45', read: true },
];

export const blogPosts = [
  { id: '1', title: 'How Smart Sensors Are Revolutionizing Kenyan Agriculture', date: '2025-02-10', excerpt: 'Discover how IoT sensors are helping farmers in Kenya optimize water usage and increase crop yields by up to 40%.', category: 'Technology' },
  { id: '2', title: 'Solar-Powered Cold Storage: Reducing Post-Harvest Loss', date: '2025-02-05', excerpt: 'Post-harvest losses cost Kenyan farmers billions annually. Learn how solar-powered cold storage is changing the game.', category: 'Innovation' },
  { id: '3', title: 'The Future of Sustainable Farming in East Africa', date: '2025-01-28', excerpt: 'A deep dive into how renewable energy and precision agriculture are creating a more sustainable future for African farmers.', category: 'Sustainability' },
  { id: '4', title: 'Understanding Soil pH: A Guide for Kenyan Farmers', date: '2025-01-20', excerpt: 'Soil pH affects nutrient availability and crop health. Learn how to monitor and optimize your soil conditions.', category: 'Education' },
];

export const teamMembers = [
  { name: 'Isack Fardosa', role: 'Founder & CEO', bio: 'Passionate about using technology to transform agriculture in Kenya.' },
  { name: 'Sarah Njeri', role: 'CTO', bio: 'Expert in IoT systems and renewable energy integration for farming.' },
  { name: 'David Omondi', role: 'Head of Operations', bio: 'Experienced in agricultural supply chain management across East Africa.' },
  { name: 'Lucy Wambui', role: 'Lead Engineer', bio: 'Specializes in sensor technology and data analytics for precision farming.' },
];

export function generateSensorHistory(hours: number = 24): { time: string; moisture: number; humidity: number; ph: number }[] {
  const data = [];
  const now = new Date();
  for (let i = hours; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 3600000);
    data.push({
      time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      moisture: 40 + Math.random() * 35 + Math.sin(i / 4) * 10,
      humidity: 50 + Math.random() * 30 + Math.cos(i / 3) * 8,
      ph: 6.0 + Math.random() * 0.8 + Math.sin(i / 6) * 0.3,
    });
  }
  return data;
}

export function generateSolarData(): { time: string; generation: number; consumption: number }[] {
  const data = [];
  for (let i = 0; i < 24; i++) {
    const hour = i;
    const sunFactor = hour >= 6 && hour <= 18 ? Math.sin(((hour - 6) / 12) * Math.PI) : 0;
    data.push({
      time: `${hour.toString().padStart(2, '0')}:00`,
      generation: sunFactor * (18 + Math.random() * 7),
      consumption: 2 + Math.random() * 3,
    });
  }
  return data;
}
