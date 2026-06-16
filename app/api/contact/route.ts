import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, service, message } = body;

    if (!name || !email || !phone) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const notes = [service, message].filter(Boolean).join(" — ");
    const [first, ...rest] = name.trim().split(" ");
    const last = rest.join(" ") || "";

    const response = await fetch('https://monty-reservations-frontend-610528233883.us-east1.run.app/api/contactform', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ first, last, email, phone, notes }),
    });

    console.log("Contact form submission response:", response);
    if (!response.ok) {
      return NextResponse.json({ error: "Failed to submit form" }, { status: response.status});
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
