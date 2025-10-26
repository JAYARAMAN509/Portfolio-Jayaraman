import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema } from "@shared/schema";

// Email delivery stub - simulates email sending
// In production, replace with actual email service (SendGrid, Nodemailer, etc.)
async function sendEmailNotification(contact: {
  name: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
}): Promise<{ success: boolean; error?: string }> {
  try {
    // Simulate email delivery
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('📧 EMAIL NOTIFICATION (Simulated)');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('To: jayaramanravi2003@gmail.com');
    console.log('From:', contact.email);
    console.log('Reply-To:', contact.email);
    console.log('Subject:', contact.subject);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('Name:', contact.name);
    console.log('Mobile:', contact.mobile);
    console.log('Message:', contact.message);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    
    // Simulate async email service call
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // TODO: Replace with actual email service in production:
    // const result = await emailService.send({
    //   to: 'jayaramanravi2003@gmail.com',
    //   from: 'noreply@jayaraman.com',
    //   replyTo: contact.email,
    //   subject: `Portfolio Contact: ${contact.subject}`,
    //   html: `
    //     <h2>New Contact Form Submission</h2>
    //     <p><strong>From:</strong> ${contact.name} (${contact.email})</p>
    //     <p><strong>Mobile:</strong> ${contact.mobile}</p>
    //     <p><strong>Subject:</strong> ${contact.subject}</p>
    //     <p><strong>Message:</strong></p>
    //     <p>${contact.message}</p>
    //   `
    // });
    
    return { success: true };
  } catch (error: any) {
    console.error('❌ Email delivery failed:', error.message);
    return { success: false, error: error.message };
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSchema.parse(req.body);
      const contact = await storage.createContact(validatedData);
      
      // Send email notification
      const emailResult = await sendEmailNotification(validatedData);
      
      if (!emailResult.success) {
        console.warn('Contact saved but email notification failed:', emailResult.error);
        // Still return success since contact was saved
        // In production, you might want to queue for retry
      }
      
      res.json({
        success: true,
        message: "Your query has been successfully sent to Mr. Jayaraman!",
        contact,
        emailSent: emailResult.success,
      });
    } catch (error: any) {
      console.error("Error creating contact:", error);
      res.status(400).json({
        success: false,
        message: error.message || "Failed to send message",
      });
    }
  });

  // Get all contacts (optional - for admin view)
  app.get("/api/contacts", async (req, res) => {
    try {
      const contacts = await storage.getContacts();
      res.json({ contacts });
    } catch (error) {
      console.error("Error fetching contacts:", error);
      res.status(500).json({
        success: false,
        message: "Failed to fetch contacts",
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
