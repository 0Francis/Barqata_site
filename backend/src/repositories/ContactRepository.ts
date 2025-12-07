import prisma from '../config/database';
import { ContactStatus } from '@prisma/client';

export class ContactRepository {
  async createContact(data: any) {
    return prisma.contact.create({ data });
  }

  async getAllContacts() {
    return prisma.contact.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async getContactById(id: string) {
    return prisma.contact.findUnique({ where: { id } });
  }

  async updateContactStatus(id: string, status: ContactStatus) {
    return prisma.contact.update({
      where: { id },
      data: { status }
    });
  }

  async deleteContact(id: string) {
    return prisma.contact.delete({ where: { id } });
  }
}
