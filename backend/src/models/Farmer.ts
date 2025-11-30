import { User } from './User';

export class Farmer {
  constructor(
    public user: User,
    public name: string,
    public phone: string | null,
    public farmName: string,
    public farmSize: number,
    public location: string | null
  ) {}

  static fromPrisma(user: {
    id: string;
    email: string;
    password: string;
    role: string;
    createdAt: Date;
    updatedAt: Date;
    profile: {
      name: string;
      phone: string | null;
      farmName: string;
      farmSize: number;
      location: string | null;
    } | null;
  }): Farmer {
    if (!user.profile) {
      throw new Error('User profile is required for Farmer');
    }

    return new Farmer(
      User.fromPrisma(user),
      user.profile.name,
      user.profile.phone,
      user.profile.farmName,
      user.profile.farmSize,
      user.profile.location
    );
  }

  toJSON() {
    return {
      ...this.user.toJSON(),
      name: this.name,
      phone: this.phone,
      farmName: this.farmName,
      farmSize: this.farmSize,
      location: this.location
    };
  }
}