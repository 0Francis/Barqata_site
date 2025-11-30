import prisma from '../config/database';
import { BaseRepository } from './BaseRepository';
import { UserRole } from '../types/prisma';

export class UserRepository extends BaseRepository<any> {
  protected model = prisma.user;

  async findByEmail(email: string): Promise<any | null> {
    return this.model.findUnique({ 
      where: { email },
      include: { profile: true }
    });
  }

  async findFarmersWithProfiles(page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;
    
    const [users, total] = await Promise.all([
      this.model.findMany({
        where: { role: 'FARMER' },
        include: { profile: true },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' }
      }),
      this.model.count({ where: { role: 'FARMER' } })
    ]);

    return {
      users,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    };
  }

  async createWithProfile(data: {
    email: string;
    password: string;
    role: UserRole;
    name: string;
    farmName: string;
    farmSize: number;
    phone?: string;
    location?: string;
  }) {
    return this.model.create({
      data: {
        email: data.email,
        password: data.password,
        role: data.role,
        profile: {
          create: {
            name: data.name,
            farmName: data.farmName,
            farmSize: data.farmSize,
            phone: data.phone,
            location: data.location
          }
        }
      },
      include: { profile: true }
    });
  }
}