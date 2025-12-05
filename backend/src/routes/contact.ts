import { FastifyInstance } from 'fastify';
import { contactFormSchema } from '../utils/validation';
import { Logger } from '../utils/logger';
import { ContactRepository } from '../repositories/ContactRepository';
import { authenticate } from '../middleware/auth';

export async function contactRoutes(fastify: FastifyInstance) {
  const contactRepo = new ContactRepository();

  fastify.post('/send', {
    schema: {
      body: contactFormSchema
    }
  }, async (request, reply) => {
    try {
      const contactData = request.body as any;
      Logger.info('Contact form submission received', {
        email: contactData.email,
        subject: contactData.subject,
        name: contactData.name
      });

      // Save to database
      const savedContact = await contactRepo.createContact(contactData);

      return {
        success: true,
        message: 'Contact form submitted successfully. We will get back to you soon.',
        data: savedContact
      };
    } catch (error: any) {
      Logger.error('Contact form submission failed', error);
      return reply.status(500).send({
        success: false,
        error: 'Failed to process contact form submission'
      });
    }
  });

  // Get contact submissions (admin only)
  fastify.get('/submissions', {
    preHandler: [authenticate],
  }, async (request, reply) => {
    // Only allow admin users
    if (!request.user || request.user.role !== 'ADMIN') {
      return reply.status(403).send({
        success: false,
        error: 'Forbidden: Admins only'
      });
    }
    try {
      const contacts = await contactRepo.getAllContacts();
      return {
        success: true,
        data: contacts
      };
    } catch (error: any) {
      Logger.error('Failed to fetch contact submissions', error);
      return reply.status(500).send({
        success: false,
        error: 'Failed to fetch contact submissions'
      });
    }
  });
}