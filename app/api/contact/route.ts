import { NextResponse } from 'next/server';
import { Resend } from 'resend';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, organization, deploymentArea, useCase } = body;

    // Validate required fields
    if (!name || !email || !deploymentArea || !useCase) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    const productType = 'Moby Labs Keiko 1';
    const priceRange = '$800 - $1,200 per Keiko 1 unit';

    const emailContent = `
New Quote Request - ${productType}

Name: ${name}
Email: ${email}
${organization ? `Vessel/Operator: ${organization}` : ''}
Operating Area: ${deploymentArea}
Use Case: ${useCase}

Estimated Pricing: ${priceRange}
    `.trim();

    const emailContentConfirm = `
Dear ${name},

Thank you for your interest in our ${productType}. We have received your quote request and will get back to you shortly.
    `.trim();

    // Send email to Moby Labs contact address
    const data = await resend.emails.send({
      from: 'Moby Labs <info@mobylabs.org>', // You'll need to update this with your verified domain
      to: ['contact@mobylabs.org'],
      replyTo: email,
      subject: `${productType} Quote Request from ${name}`,
      text: emailContent,
    });

    // Send confirmation email to user
    const data_confirm = await resend.emails.send({
      from: 'Moby Labs <info@mobylabs.org>', // You'll need to update this with your verified domain
      to: [email],
      replyTo: 'contact@mobylabs.org',
      subject: `${productType} Quote Request from ${name}`,
      text: emailContentConfirm,
    });

    return NextResponse.json({ success: true, data, data_confirm });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: 'Failed to send email' },
      { status: 500 }
    );
  }
}
