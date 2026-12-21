import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, website, message } = body || {};

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required.' },
        { status: 400 }
      );
    }

    // Ready for Nodemailer / SMTP / MongoDB persistence integration
    return NextResponse.json(
      {
        success: true,
        message: `Thank you, ${name}. Your inquiry has been received.`,
        data: { name, email, website: website || '' },
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
