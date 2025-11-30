import { UserRole } from '../types/prisma';

export class User {
  constructor(
    public id: string,
    public email: string,
    public password: string,
    public role: UserRole,
    public createdAt: Date,
    public updatedAt: Date
  ) {}

  static fromPrisma(user: {
    id: string;
    email: string;
    password: string;
    role: string;
    createdAt: Date;
    updatedAt: Date;
  }): User {
    return new User(
      user.id,
      user.email,
      user.password,
      user.role as UserRole,
      user.createdAt,
      user.updatedAt
    );
  }

  toJSON() {
    return {
      id: this.id,
      email: this.email,
      role: this.role,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }
}