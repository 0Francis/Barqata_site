import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';
import { UserRole, SensorType, SensorStatus, HubStatus, PaymentStatus } from '../src/types/prisma';

const prisma = new PrismaClient();

async function main() {
  const seedPassword = process.env.SEED_ADMIN_PASSWORD;
  
  if (!seedPassword) {
    throw new Error('SEED_ADMIN_PASSWORD environment variable is required');
  }

  console.log('Seeding database...');

  // Create admin users
  const adminEmails = [
    'francis.wainaina@strathmore.edu',
    'isackfardosa4@gmail.com',
    'angela.thuo@strathmore.edu',
    'angelamburu11@gmail.com'
  ];

  for (const email of adminEmails) {
    const hashedPassword = await bcrypt.hash(seedPassword, 12);
    
    await prisma.user.upsert({
      where: { email },
      update: {},
      create: {
        email,
        password: hashedPassword,
        role: UserRole.ADMIN,
        profile: {
          create: {
            name: email.split('@')[0],
            farmName: 'BARQATA Headquarters',
            farmSize: 0,
            phone: '+254700000000'
          }
        }
      }
    });
  }

  console.log('Created admin users');

  // Create sample farmers
  const sampleFarmers = [
    {
      email: 'john.mwangi@example.com',
      name: 'John Mwangi',
      farmName: 'Green Valley Farm',
      farmSize: 25.5,
      phone: '+254711111111',
      location: 'Nakuru'
    },
    {
      email: 'mary.wanjiku@example.com',
      name: 'Mary Wanjiku',
      farmName: 'Sunrise Acres',
      farmSize: 18.2,
      phone: '+254722222222',
      location: 'Kiambu'
    },
    {
      email: 'david.kamau@example.com',
      name: 'David Kamau',
      farmName: 'Highland Farm',
      farmSize: 32.7,
      phone: '+254733333333',
      location: 'Muranga'
    },
    {
      email: 'sarah.odhiambo@example.com',
      name: 'Sarah Odhiambo',
      farmName: 'Lakeview Farm',
      farmSize: 15.8,
      phone: '+254744444444',
      location: 'Kisumu'
    },
    {
      email: 'peter.gitonga@example.com',
      name: 'Peter Gitonga',
      farmName: 'Mountain View Farm',
      farmSize: 28.3,
      phone: '+254755555555',
      location: 'Meru'
    },
    {
      email: 'grace.akinyi@example.com',
      name: 'Grace Akinyi',
      farmName: 'Riverbend Farm',
      farmSize: 21.6,
      phone: '+254766666666',
      location: 'Kakamega'
    },
    {
      email: 'james.mutiso@example.com',
      name: 'James Mutiso',
      farmName: 'Sunset Farm',
      farmSize: 19.4,
      phone: '+254777777777',
      location: 'Machakos'
    },
    {
      email: 'linda.chebet@example.com',
      name: 'Linda Chebet',
      farmName: 'Green Hills Farm',
      farmSize: 26.9,
      phone: '+254788888888',
      location: 'Eldoret'
    }
  ];

  for (const farmerData of sampleFarmers) {
    const hashedPassword = await bcrypt.hash('farmer123', 12);
    
    await prisma.user.upsert({
      where: { email: farmerData.email },
      update: {},
      create: {
        email: farmerData.email,
        password: hashedPassword,
        role: UserRole.FARMER,
        profile: {
          create: {
            name: farmerData.name,
            farmName: farmerData.farmName,
            farmSize: farmerData.farmSize,
            phone: farmerData.phone,
            location: farmerData.location
          }
        }
      }
    });
  }

  console.log('Created sample farmers');

  // Get farmer users to assign sensors
  const farmers = await prisma.user.findMany({
    where: { role: UserRole.FARMER },
    include: { profile: true }
  });

  // Create hubs for farmers
  for (const farmer of farmers) {
    const hub = await prisma.hub.create({
      data: {
        name: `${farmer.profile!.farmName} Hub`,
        location: farmer.profile!.location || 'Farm Center',
        status: HubStatus.ACTIVE,
        farmerId: farmer.id
      }
    });

    // Create sensors for each farmer
    const sensorTypes = [
      SensorType.SOIL_MOISTURE,
      SensorType.TEMPERATURE,
      SensorType.HUMIDITY,
      SensorType.PH,
      SensorType.MULTI_PARAMETER
    ];

    for (let i = 0; i < 3; i++) {
      const sensorType = sensorTypes[Math.floor(Math.random() * sensorTypes.length)];
      
      await prisma.sensor.create({
        data: {
          name: `${sensorType.replace('_', ' ')} Sensor ${i + 1}`,
          type: sensorType,
          status: SensorStatus.ACTIVE,
          location: `Field ${i + 1}`,
          farmerId: farmer.id,
          hubId: hub.id,
          readings: {
            create: Array.from({ length: 50 }, (_, j) => ({
              temperature: sensorType !== SensorType.PH ? Math.random() * 35 + 10 : null,
              humidity: sensorType !== SensorType.PH ? Math.random() * 80 + 20 : null,
              soilMoisture: sensorType === SensorType.SOIL_MOISTURE || sensorType === SensorType.MULTI_PARAMETER ? Math.random() * 100 : null,
              pH: sensorType === SensorType.PH || sensorType === SensorType.MULTI_PARAMETER ? Math.random() * 7 + 4.5 : null,
              batteryLevel: Math.random() * 50 + 50,
              timestamp: new Date(Date.now() - j * 3600000) // Last 50 hours
            }))
          }
        }
      });
    }

    // Create sample payments
    await prisma.payment.create({
      data: {
        profileId: farmer.profile!.id,
        amount: 1500 + Math.random() * 1000,
        status: Math.random() > 0.7 ? PaymentStatus.PAID : PaymentStatus.PENDING,
        description: 'Monthly subscription fee',
        dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      }
    });
  }

  console.log('Created sensors, readings, hubs, and payments');

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });