// app/api/newsletter/route.ts
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const { email } = await req.json()

  if (!email || !email.includes("@")) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 })
  }

  const API_KEY = process.env.MAILCHIMP_API_KEY
  const SERVER = process.env.MAILCHIMP_SERVER // e.g. "us8"
  const AUDIENCE_ID = process.env.MAILCHIMP_AUDIENCE_ID

  try {
    const response = await fetch(
      `https://${SERVER}.api.mailchimp.com/3.0/lists/${AUDIENCE_ID}/members`,
      {
        method: "POST",
        headers: {
          Authorization: `Basic ${Buffer.from(`anystring:${API_KEY}`).toString("base64")}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email_address: email,
          status: "subscribed",
        }),
      },
    )

    const data = await response.json()

    // Already subscribed — treat as success
    if (response.status === 400 && data.title === "Member Exists") {
      return NextResponse.json({ success: true })
    }

    if (!response.ok) {
      console.error("Mailchimp error:", data)
      return NextResponse.json(
        { error: data.detail || "Mailchimp error" },
        { status: 500 },
      )
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error("Newsletter error:", err)
    return NextResponse.json({ error: "Server error" }, { status: 500 })
  }
}
