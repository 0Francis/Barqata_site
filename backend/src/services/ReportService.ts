import prisma from '../config/database';
import { SensorReport, SensorReportSummary, SensorReportAlerts, DailyAverage } from '../types';

export class ReportService {
  
  async generateSensorReport(farmerId: string, days: number = 30): Promise<{ success: boolean; data: SensorReport }> {
    const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
    const endDate = new Date();

    // Get all readings for farmer's sensors
    const readings = await prisma.sensorReading.findMany({
      where: {
        sensor: { farmerId },
        timestamp: { gte: startDate, lte: endDate }
      },
      orderBy: { timestamp: 'asc' }
    });

    // Calculate aggregates
    const temps = readings.map(r => r.temperature).filter((t): t is number => t !== null);
    const humidities = readings.map(r => r.humidity).filter((h): h is number => h !== null);
    const moistures = readings.map(r => r.soilMoisture).filter((m): m is number => m !== null);
    const batteries = readings.map(r => r.batteryLevel).filter((b): b is number => b !== null);

    const avg = (arr: number[]): number | null => arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : null;

    // Count alerts
    const highTempCount = temps.filter(t => t > 35).length;
    const lowBatteryCount = batteries.filter(b => b < 15).length;

    // Group by day for daily averages
    const dailyMap = new Map<string, { temps: number[]; hums: number[]; moist: number[] }>();
    readings.forEach(r => {
      const dateKey = r.timestamp.toISOString().split('T')[0];
      if (!dailyMap.has(dateKey)) {
        dailyMap.set(dateKey, { temps: [], hums: [], moist: [] });
      }
      const day = dailyMap.get(dateKey)!;
      if (r.temperature !== null) day.temps.push(r.temperature);
      if (r.humidity !== null) day.hums.push(r.humidity);
      if (r.soilMoisture !== null) day.moist.push(r.soilMoisture);
    });

    const dailyAverages: DailyAverage[] = Array.from(dailyMap.entries()).map(([date, data]) => ({
      date,
      temperature: avg(data.temps),
      humidity: avg(data.hums),
      soilMoisture: avg(data.moist)
    }));

    const summary: SensorReportSummary = {
      totalReadings: readings.length,
      avgTemperature: avg(temps),
      avgHumidity: avg(humidities),
      avgSoilMoisture: avg(moistures),
      minBatteryLevel: batteries.length ? Math.min(...batteries) : null
    };

    const alerts: SensorReportAlerts = {
      highTempCount,
      lowBatteryCount,
      offlineEvents: 0 // Would need to track this separately
    };

    const report: SensorReport = {
      period: { start: startDate, end: endDate },
      summary,
      alerts,
      dailyAverages
    };

    return {
      success: true,
      data: report
    };
  }

  // Export to CSV
  async exportReportCSV(farmerId: string, days: number = 30): Promise<string> {
    const readings = await prisma.sensorReading.findMany({
      where: {
        sensor: { farmerId },
        timestamp: { gte: new Date(Date.now() - days * 24 * 60 * 60 * 1000) }
      },
      include: { sensor: { select: { name: true, type: true } } },
      orderBy: { timestamp: 'desc' }
    });

    const headers = 'Timestamp,Sensor,Type,Temperature,Humidity,Soil Moisture,pH,Battery\n';
    const rows = readings.map(r => 
      `${r.timestamp.toISOString()},${r.sensor.name},${r.sensor.type},${r.temperature ?? ''},${r.humidity ?? ''},${r.soilMoisture ?? ''},${r.pH ?? ''},${r.batteryLevel ?? ''}`
    ).join('\n');

    return headers + rows;
  }

  // Get sensor statistics for a specific sensor
  async getSensorStats(sensorId: string, days: number = 7) {
    const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
    
    const readings = await prisma.sensorReading.findMany({
      where: {
        sensorId,
        timestamp: { gte: startDate }
      },
      orderBy: { timestamp: 'asc' }
    });

    if (readings.length === 0) {
      return {
        success: true,
        data: {
          sensorId,
          period: { start: startDate, end: new Date() },
          readings: 0,
          stats: null
        }
      };
    }

    const temps = readings.map(r => r.temperature).filter((t): t is number => t !== null);
    const humidities = readings.map(r => r.humidity).filter((h): h is number => h !== null);
    const moistures = readings.map(r => r.soilMoisture).filter((m): m is number => m !== null);

    const calcStats = (arr: number[]) => {
      if (arr.length === 0) return null;
      const sorted = [...arr].sort((a, b) => a - b);
      return {
        min: sorted[0],
        max: sorted[sorted.length - 1],
        avg: arr.reduce((a, b) => a + b, 0) / arr.length,
        median: sorted[Math.floor(sorted.length / 2)]
      };
    };

    return {
      success: true,
      data: {
        sensorId,
        period: { start: startDate, end: new Date() },
        readings: readings.length,
        stats: {
          temperature: calcStats(temps),
          humidity: calcStats(humidities),
          soilMoisture: calcStats(moistures)
        }
      }
    };
  }

  // Get cold storage report for a farmer
  async getColdStorageReport(farmerId: string) {
    const storage = await prisma.coldStorage.findMany({
      where: { farmerId },
      orderBy: { createdAt: 'desc' }
    });

    const active = storage.filter((s: any) => s.status === 'ACTIVE');
    const completed = storage.filter((s: any) => s.status === 'COMPLETED');
    const totalQuantity = storage.reduce((sum: number, s: any) => sum + s.quantity, 0);
    const totalCharges = storage.reduce((sum: number, s: any) => sum + s.totalCharge, 0);

    return {
      success: true,
      data: {
        summary: {
          totalBookings: storage.length,
          activeBookings: active.length,
          completedBookings: completed.length,
          totalQuantityStored: totalQuantity,
          totalCharges,
          currency: 'KES'
        },
        bookings: storage
      }
    };
  }

  // Get a sample user profile with full data for demo
  async getSampleUserProfile() {
    // Get a farmer with sensors
    const farmer = await prisma.user.findFirst({
      where: { role: 'FARMER' },
      include: {
        profile: true,
        sensors: {
          include: {
            readings: {
              take: 100,
              orderBy: { timestamp: 'desc' }
            }
          }
        },
        coldStorage: {
          orderBy: { createdAt: 'desc' }
        }
      }
    });

    if (!farmer) {
      return { success: false, error: 'No farmer found' };
    }

    // Calculate sensor stats
    const activeSensors = farmer.sensors.filter(s => s.status === 'ACTIVE').length;
    const inactiveSensors = farmer.sensors.filter(s => s.status === 'INACTIVE').length;
    const maintenanceSensors = farmer.sensors.filter(s => s.status === 'MAINTENANCE').length;

    // Calculate usage stats
    const allReadings = farmer.sensors.flatMap(s => s.readings);
    const lastReading = allReadings.length > 0 
      ? allReadings.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())[0]
      : null;
    
    // Calculate avg readings per day (last 30 days)
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const recentReadings = allReadings.filter(r => new Date(r.timestamp) >= thirtyDaysAgo);
    const avgReadingsPerDay = recentReadings.length / 30;

    // Cold storage summary
    const activeColdStorage = farmer.coldStorage.filter(s => s.status === 'ACTIVE');
    const totalQuantity = farmer.coldStorage.reduce((sum, s) => sum + s.quantity, 0);
    const totalCharges = farmer.coldStorage.reduce((sum, s) => sum + s.totalCharge, 0);

    // Generate sensor report
    const reportResult = await this.generateSensorReport(farmer.id, 30);

    return {
      success: true,
      data: {
        user: {
          id: farmer.id,
          name: farmer.profile?.name || 'Unknown',
          email: farmer.email,
          farmName: farmer.profile?.farmName || 'Unknown Farm',
          location: farmer.profile?.location || 'Kenya',
          farmSize: farmer.profile?.farmSize || null,
          createdAt: farmer.createdAt.toISOString()
        },
        sensors: {
          total: farmer.sensors.length,
          active: activeSensors,
          inactive: inactiveSensors,
          maintenance: maintenanceSensors,
          list: farmer.sensors.map(s => ({
            id: s.id,
            name: s.name,
            type: s.type,
            status: s.status,
            lastReading: s.readings[0] || null
          }))
        },
        usage: {
          totalReadings: allReadings.length,
          lastReading: lastReading?.timestamp?.toISOString() || null,
          avgReadingsPerDay: Math.round(avgReadingsPerDay * 10) / 10
        },
        coldStorage: farmer.coldStorage.length > 0 ? {
          hasActiveBooking: activeColdStorage.length > 0,
          totalBookings: farmer.coldStorage.length,
          activeBookings: activeColdStorage.length,
          totalQuantityStored: totalQuantity,
          totalCharges,
          recentBookings: farmer.coldStorage.slice(0, 5)
        } : null,
        sensorReport: reportResult.success ? reportResult.data : null
      }
    };
  }
}

export const reportService = new ReportService();
