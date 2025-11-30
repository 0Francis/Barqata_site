import prisma from '../config/database';

export class ContactRepository {
  async createContact(data: any) {
    return prisma.contact.create({ data });
  }

  async getAllContacts() {
    return prisma.contact.findMany({ orderBy: { createdAt: 'desc' } });
  }
}
