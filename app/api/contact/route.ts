import { NextResponse } from 'next/server';
import { Resend } from 'resend';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, organization, message } = body;

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    const emailContent = `
New message from the Moby Labs site

Name: ${name}
Email: ${email}
${organization ? `Organization: ${organization}` : ''}

${message}
    `.trim();

    const emailContentConfirm = `
Dear ${name},

Thanks for writing to Moby Labs. We have your message and will reply soon.
    `.trim();

    // Send email to Moby Labs contact address
    const data = await resend.emails.send({
      from: 'Moby Labs <info@mobylabs.org>', // You'll need to update this with your verified domain
      to: ['contact@mobylabs.org'],
      replyTo: email,
      subject: `Moby Labs message from ${name}`,
      text: emailContent,
    });

    // Resend reports failures in the result instead of throwing.
    if (data.error) throw new Error(data.error.message);

    // Send confirmation email to user
    const data_confirm = await resend.emails.send({
      from: 'Moby Labs <info@mobylabs.org>', // You'll need to update this with your verified domain
      to: [email],
      replyTo: 'contact@mobylabs.org',
      subject: 'We got your message | Moby Labs',
      text: emailContentConfirm,
    });
    if (data_confirm.error) {
      console.error('Confirmation email failed:', data_confirm.error);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: 'Failed to send email' },
      { status: 500 }
    );
  }
}
