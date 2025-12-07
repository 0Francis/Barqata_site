import { FastifyInstance } from 'fastify';
import { contactFormSchema } from '../utils/validation';
import { Logger } from '../utils/logger';
import { ContactRepository } from '../repositories/ContactRepository';
import { authenticate, requireRole } from '../middleware/auth';
import { ContactStatus } from '@prisma/client';
import nodemailer from 'nodemailer';

const DEMO_MODE = true;

// TODO: Update target email before deployment
const TARGET_EMAIL = process.env.CONTACT_EMAIL || 'isackfardosa4@gmail.com';

const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

// Send email function
const sendContactEmail = async (contactData: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) => {
  const transporter = createTransporter();
  
  const mailOptions = {
    from: `"BARQATA Contact Form" <${process.env.SMTP_USER || 'noreply@barqata.com'}>`,
    to: TARGET_EMAIL,
    replyTo: contactData.email,
    subject: `[BARQATA Contact] ${contactData.subject} - from ${contactData.name}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #22c55e, #16a34a); padding: 20px; text-align: center;">
          <h1 style="color: white; margin: 0;">BARQATA Contact Form</h1>
        </div>
        <div style="padding: 30px; background: #f9fafb;">
          <h2 style="color: #1f2937; margin-top: 0;">New Contact Form Submission</h2>
          
          <div style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <p style="margin: 0 0 10px 0;"><strong>From:</strong> ${contactData.name}</p>
            <p style="margin: 0 0 10px 0;"><strong>Email:</strong> <a href="mailto:${contactData.email}">${contactData.email}</a></p>
            <p style="margin: 0;"><strong>Subject:</strong> ${contactData.subject}</p>
          </div>
          
          <div style="background: white; padding: 20px; border-radius: 8px;">
            <h3 style="color: #1f2937; margin-top: 0;">Message:</h3>
            <p style="color: #4b5563; line-height: 1.6; white-space: pre-wrap;">${contactData.message}</p>
          </div>
          
          <div style="margin-top: 20px; padding: 15px; background: #ecfdf5; border-radius: 8px; border-left: 4px solid #22c55e;">
            <p style="margin: 0; color: #166534; font-size: 14px;">
              You can reply directly to this email to respond to ${contactData.name}.
            </p>
          </div>
        </div>
        <div style="padding: 20px; text-align: center; color: #6b7280; font-size: 12px;">
          <p>This email was sent from the BARQATA contact form.</p>
          <p>  ${new Date().getFullYear()} BARQATA - Solar-Powered Agriculture</p>
        </div>
      </div>
    `,
    text: `
BARQATA Contact Form Submission

From: ${contactData.name}
Email: ${contactData.email}
Subject: ${contactData.subject}

Message:
${contactData.message}

---
This email was sent from the BARQATA contact form.
    `,
  };

  return transporter.sendMail(mailOptions);
};

export async function contactRoutes(fastify: FastifyInstance) {
  const contactRepo = new ContactRepository();

  // TEMPORARY: Removed Fastify schema validation (was causing FST_ERR_SCH_VALIDATION_BUILD)
  // Using manual Zod validation instead
  fastify.post('/send', async (request, reply) => {
    // Validate with Zod manually
    const parseResult = contactFormSchema.safeParse(request.body);
    if (!parseResult.success) {
      return reply.status(400).send({
        success: false,
        error: 'Validation failed',
        details: parseResult.error.errors
      });
    }
    try {
      const contactData = parseResult.data;
      Logger.info('Contact form submission received', {
        email: contactData.email,
        subject: contactData.subject,
        name: contactData.name
      });

      // Save to database
      const savedContact = await contactRepo.createContact(contactData);

      // Send email notification
      // TEMPORARY: Email sending may fail if SMTP is not configured - gracefully handle
      try {
        if (process.env.SMTP_USER && process.env.SMTP_PASS) {
          await sendContactEmail(contactData);
          Logger.info('Contact email sent successfully', { to: TARGET_EMAIL });
        } else {
          Logger.warn('SMTP not configured - email not sent. Contact saved to database.');
        }
      } catch (emailError: any) {
        // Log email error but don't fail the request - contact is saved to DB
        Logger.error('Failed to send contact email', emailError);
      }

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

  // Get contact submissions (demo: no auth required)
  fastify.get('/submissions', {
    preHandler: DEMO_MODE ? [] : [authenticate],
  }, async (request, reply) => {
    // In production, only allow admin users
    if (!DEMO_MODE && (!request.user || request.user.role !== 'ADMIN')) {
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

  // Mark contact as read (demo: no auth required)
  fastify.patch('/submissions/:id/read', {
    preHandler: DEMO_MODE ? [] : [authenticate],
  }, async (request, reply) => {
    if (!DEMO_MODE && (!request.user || request.user.role !== 'ADMIN')) {
      return reply.status(403).send({
        success: false,
        error: 'Forbidden: Admins only'
      });
    }
    try {
      const { id } = request.params as { id: string };
      const contact = await contactRepo.updateContactStatus(id, ContactStatus.READ);
      return {
        success: true,
        data: contact
      };
    } catch (error: any) {
      Logger.error('Failed to mark contact as read', error);
      return reply.status(500).send({
        success: false,
        error: 'Failed to update contact status'
      });
    }
  });

  // Reply to contact (demo: no auth required)
  fastify.post('/submissions/:id/reply', {
    preHandler: DEMO_MODE ? [] : [authenticate],
  }, async (request, reply) => {
    if (!DEMO_MODE && (!request.user || request.user.role !== 'ADMIN')) {
      return reply.status(403).send({
        success: false,
        error: 'Forbidden: Admins only'
      });
    }
    try {
      const { id } = request.params as { id: string };
      const { message, toEmail, toName } = request.body as { 
        message: string; 
        toEmail: string; 
        toName: string;
      };

      // Get original contact
      const contact = await contactRepo.getContactById(id);
      if (!contact) {
        return reply.status(404).send({
          success: false,
          error: 'Contact not found'
        });
      }

      // Send reply email
      try {
        if (process.env.SMTP_USER && process.env.SMTP_PASS) {
          const transporter = createTransporter();
          await transporter.sendMail({
            from: `"BARQATA Team" <${process.env.SMTP_USER || 'noreply@barqata.com'}>`,
            to: toEmail,
            subject: `Re: ${contact.subject} - BARQATA`,
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <div style="background: linear-gradient(135deg, #22c55e, #16a34a); padding: 20px; text-align: center;">
                  <h1 style="color: white; margin: 0;">BARQATA</h1>
                </div>
                <div style="padding: 30px; background: #f9fafb;">
                  <p style="color: #1f2937;">Dear ${toName},</p>
                  <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <p style="color: #4b5563; line-height: 1.6; white-space: pre-wrap;">${message}</p>
                  </div>
                  <p style="color: #6b7280; font-size: 14px;">Best regards,<br>The BARQATA Team</p>
                </div>
                <div style="padding: 20px; text-align: center; color: #6b7280; font-size: 12px;">
                  <p>  ${new Date().getFullYear()} BARQATA - Solar-Powered Agriculture</p>
                </div>
              </div>
            `,
            text: `Dear ${toName},\n\n${message}\n\nBest regards,\nThe BARQATA Team`
          });
          Logger.info('Reply email sent', { to: toEmail });
        } else {
          Logger.warn('SMTP not configured - reply email not sent');
        }
      } catch (emailError: any) {
        Logger.error('Failed to send reply email', emailError);
      }

      // Update contact status
      await contactRepo.updateContactStatus(id, ContactStatus.REPLIED);

      return {
        success: true,
        message: 'Reply sent successfully'
      };
    } catch (error: any) {
      Logger.error('Failed to send reply', error);
      return reply.status(500).send({
        success: false,
        error: 'Failed to send reply'
      });
    }
  });

  // Delete contact (demo: no auth required)
  fastify.delete('/submissions/:id', {
    preHandler: DEMO_MODE ? [] : [authenticate],
  }, async (request, reply) => {
    if (!DEMO_MODE && (!request.user || request.user.role !== 'ADMIN')) {
      return reply.status(403).send({
        success: false,
        error: 'Forbidden: Admins only'
      });
    }
    try {
      const { id } = request.params as { id: string };
      await contactRepo.deleteContact(id);
      return {
        success: true,
        message: 'Contact deleted successfully'
      };
    } catch (error: any) {
      Logger.error('Failed to delete contact', error);
      return reply.status(500).send({
        success: false,
        error: 'Failed to delete contact'
      });
    }
  });
}