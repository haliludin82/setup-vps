import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, whatsapp, service, notes } = body

    // Validate required fields
    if (!name || !email || !whatsapp || !service) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Create WhatsApp message
    const message = `*New VPS Service Order*\n\n` +
      `📛 *Name:* ${name}\n` +
      `📧 *Email:* ${email}\n` +
      `📱 *WhatsApp:* ${whatsapp}\n` +
      `🔧 *Service:* ${service}\n` +
      `📝 *Notes:* ${notes || 'No notes'}\n\n` +
      `🕐 *Time:* ${new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' })}`

    // Here you could:
    // 1. Send email notification
    // 2. Save to database
    // 3. Send to CRM
    // 4. Log the order

    console.log('New order received:', { name, email, whatsapp, service, notes })

    // For now, we'll just return success with the WhatsApp URL
    const whatsappUrl = `https://wa.me/6281584294008?text=${encodeURIComponent(message)}`

    return NextResponse.json({
      success: true,
      message: 'Order received successfully',
      whatsappUrl,
      data: {
        name,
        email,
        whatsapp,
        service,
        notes,
        timestamp: new Date().toISOString()
      }
    })

  } catch (error) {
    console.error('Error processing order:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'VPS Order API Endpoint',
    status: 'active',
    version: '1.0.0'
  })
}