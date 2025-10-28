// Simple mock sensor data utilities to simulate real-time updates

export function getRandomSensorReading() {
  // soil moisture % between 10-90
  const moisture = Math.floor(Math.random() * 80) + 10;
  // temperature C between 15-45
  const temperature = Math.floor(Math.random() * 30) + 15;
  // storage temp 0-10 C (cold storage)
  const storageTemp = (Math.random() * 10).toFixed(1);
  // pump status
  const pump = Math.random() > 0.6 ? "ON" : "OFF";
  return {
    timestamp: new Date().toISOString(),
    moisture,
    temperature,
    storageTemp,
    pump
  };
}

// create mock farmer profiles
export const FARMERS = [
  { id: "f1", name: "Amina Hussein", location: "Merti", storageUsedKg: 120, irrigationEvents: 5 },
  { id: "f2", name: "Mohammed Ali", location: "Merti", storageUsedKg: 60, irrigationEvents: 2 },
  { id: "f3", name: "Fatuma Adan", location: "Merti", storageUsedKg: 200, irrigationEvents: 7 }
];
