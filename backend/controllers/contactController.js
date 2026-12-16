import Contact from '../models/Contact.js';
import { getDbStatus, waitForDb } from '../config/db.js';

let memoryContacts = [];

const EMAIL_REGEX = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
export const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);

// Helper to send email via SMTP if configured (lazy-loads nodemailer for faster cold starts)
const sendSmtpEmail = async (contact) => {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const receiver = process.env.CONTACT_RECEIVER_EMAIL || 'musawirrehman0808@gmail.com';

  if (!user || !pass) {
    if (process.env.NODE_ENV !== 'test') {
      console.info('\x1b[36mℹ [SMTP Notice]: SMTP_USER and SMTP_PASS are not configured; automatic email delivery is unavailable.\x1b[0m');
    }
    return false;
  }

  try {
    const { default: nodemailer } = await import('nodemailer');
    const transporter = nodemailer.createTransport({
      host: host || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user,
        pass,
      },
    });

    const mailOptions = {
      from: { name: 'Portfolio Contact Form', address: user },
      replyTo: contact.email,
      to: receiver,
      subject: `[Portfolio Inquiry] ${contact.subject} - from ${contact.name}`,
      text: `New message received from portfolio contact form:\n\nName: ${contact.name}\nEmail: ${contact.email}\nService: ${contact.service}\nSubject: ${contact.subject}\n\nMessage:\n${contact.message}\n\nTimestamp: ${new Date().toLocaleString()}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1e293b; max-width: 600px; padding: 20px; border: 1px solid #e2e8f0; border-radius: 10px;">
          <h2 style="color: #0284c7; margin-bottom: 10px;">New Portfolio Inquiry</h2>
          <p><strong>From:</strong> ${escapeHtml(contact.name)} (&lt;<a href="mailto:${escapeHtml(contact.email)}">${escapeHtml(contact.email)}</a>&gt;)</p>
          <p><strong>Service:</strong> ${escapeHtml(contact.service)}</p>
          <p><strong>Subject:</strong> ${escapeHtml(contact.subject)}</p>
          <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 15px 0;" />
          <div style="background-color: #f8fafc; padding: 15px; border-radius: 8px;">
            <p style="margin: 0; white-space: pre-line;">${escapeHtml(contact.message)}</p>
          </div>
          <p style="font-size: 11px; color: #94a3b8; margin-top: 20px;">Delivered via Musawir Rehman Portfolio Contact API</p>
        </div>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`\x1b[32m✔ [SMTP Success]: Email dispatched to ${receiver} (MessageId: ${info.messageId})\x1b[0m`);
    return true;
  } catch (err) {
    console.warn(`\x1b[33m▲ [SMTP Error]: Failed to send email via SMTP:\x1b[0m ${err.message}`);
    return false;
  }
};

// @desc    Submit a contact message / hire request
// @route   POST /api/contact
export const submitContact = async (req, res) => {
  try {
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const { name, email, subject, message, service } = body;

    if (![name, email, subject, message].every((value) => typeof value === 'string' && value.trim())) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: name, email, subject, message.',
      });
    }

    const normalized = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: subject.trim(),
      message: message.trim(),
      service: typeof service === 'string' && service.trim() ? service.trim() : 'Full Stack Development',
    };

    if (
      normalized.name.length < 2 ||
      normalized.name.length > 100 ||
      normalized.email.length > 254 ||
      !EMAIL_REGEX.test(normalized.email) ||
      normalized.subject.length > 200 ||
      normalized.message.length < 10 ||
      normalized.message.length > 5000 ||
      normalized.service.length > 100 ||
      [normalized.name, normalized.email, normalized.subject, normalized.service]
        .some((value) => /[\u0000-\u001f\u007f]/.test(value)) ||
      /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(normalized.message)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please check the contact fields and their length limits, then try again.',
      });
    }

    const contactData = {
      ...normalized,
      status: 'new',
      ip: req.ip || req.connection?.remoteAddress || '',
    };

    // Dispatch email via SMTP (awaited so client knows whether direct SMTP succeeded)
    const emailSent = process.env.NODE_ENV === 'test' ? false : await sendSmtpEmail(contactData);

    if (getDbStatus()) {
      const saved = await Contact.create(contactData);
      return res.status(201).json({
        success: true,
        emailSent,
        receiverEmail: process.env.CONTACT_RECEIVER_EMAIL || 'musawirrehman0808@gmail.com',
        message: emailSent
          ? 'Your message was emailed successfully. I will get back to you shortly.'
          : 'Your message was received, but automatic email delivery is unavailable. Please use the direct email option to ensure delivery.',
        data: {
          id: saved._id,
          name: saved.name,
          createdAt: saved.createdAt,
        },
      });
    }

    // Fallback store
    const fallbackContact = {
      ...contactData,
      _id: 'inq_' + Date.now(),
      createdAt: new Date().toISOString(),
    };
    memoryContacts.unshift(fallbackContact);

    return res.status(201).json({
      success: true,
      emailSent,
      receiverEmail: process.env.CONTACT_RECEIVER_EMAIL || 'musawirrehman0808@gmail.com',
      message: emailSent
        ? 'Your message was emailed successfully. I will get back to you shortly.'
        : 'Your message was received, but automatic email delivery is unavailable. Please use the direct email option to ensure delivery.',
      data: {
        id: fallbackContact._id,
        name: fallbackContact.name,
        createdAt: fallbackContact.createdAt,
      },
    });
  } catch (error) {
    console.error('[Contact Submit Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to send message',
    });
  }
};

// @desc    Get all contact messages (for review/testing)
// @route   GET /api/contact
export const getContacts = async (req, res) => {
  try {
    if (getDbStatus()) {
      const messages = await Contact.find().sort({ createdAt: -1 });
      return res.status(200).json({
        success: true,
        source: 'mongodb',
        count: messages.length,
        data: messages,
      });
    }

    return res.status(200).json({
      success: true,
      source: 'memory_fallback',
      count: memoryContacts.length,
      data: memoryContacts,
    });
  } catch (error) {
    console.error('[Contact Retrieval Error]:', error);
    return res.status(500).json({ success: false, message: 'Failed to retrieve contact messages.' });
  }
};
