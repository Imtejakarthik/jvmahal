import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, checkin, checkout, guests, roomType, specialRequests } = body

    // Log the booking submission
    console.log("[v0] Booking submission:", {
      name,
      email,
      phone,
      checkin,
      checkout,
      guests,
      roomType,
      specialRequests,
    })

    // TODO: Integrate with Resend API or email service
    // Example:
    // await resend.emails.send({
    //   from: 'noreply@jvmahalpalace.com',
    //   to: 'reservations@jvmahalpalace.com',
    //   subject: `New Booking Request from ${name}`,
    //   html: `<h2>New Booking Request</h2>
    //          <p><strong>Name:</strong> ${name}</p>
    //          <p><strong>Email:</strong> ${email}</p>
    //          <p><strong>Phone:</strong> ${phone}</p>
    //          <p><strong>Check-in:</strong> ${checkin}</p>
    //          <p><strong>Check-out:</strong> ${checkout}</p>
    //          <p><strong>Guests:</strong> ${guests}</p>
    //          <p><strong>Room Type:</strong> ${roomType}</p>
    //          <p><strong>Special Requests:</strong> ${specialRequests}</p>`
    // })

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    console.error("[v0] Booking error:", error)
    return NextResponse.json({ error: "Failed to process booking" }, { status: 500 })
  }
}
