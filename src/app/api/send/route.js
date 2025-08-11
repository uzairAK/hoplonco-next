import { z } from "zod";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const schema = z.object({
  name: z.string().min(1),
  email: z.email(),
  tel: z.string().optional(),
  message: z.string().min(1).max(5000).optional(),
});

export async function POST(req) {
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return new Response("Bad request", { status: 400 });

  const { name, email, tel, message } = parsed.data;

  const htmlBody =`
  <h3>Contact Message</h3>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Phone:</strong> ${tel}</p>
                <p><strong>Message:</strong><br> ${message}</p>
  `;

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,           // e.g. mail.yourdomain.com
    port: Number(process.env.SMTP_PORT || 587),
    secure: true,                          // true if you use 465
    auth: {
      user: process.env.SMTP_USER,         // full mailbox/login
      pass: process.env.SMTP_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from: process.env.FROM_EMAIL,        // must be your domain/sender
      to: process.env.TO_EMAIL,            // your inbox
      subject: `New query message from ${name}`,
      replyTo: email,
    //   text: message,
      html: htmlBody
    });
    return Response.json({ ok: true });
  } catch (e) {
    console.error(e);
    return new Response("Email failed", { status: 500 });
  }
}
