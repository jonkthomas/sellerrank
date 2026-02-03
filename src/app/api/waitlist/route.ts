import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email } = body;

    // Validate email
    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json(
        { error: "Valid email is required" },
        { status: 400 },
      );
    }

    // In production, you would:
    // 1. Save to database
    // 2. Send to email marketing service (ConvertKit, Mailchimp, etc.)
    // 3. Send confirmation email
    // 4. Trigger any onboarding workflows

    // Mock successful response
    console.log(`[Waitlist] New signup: ${email}`);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    return NextResponse.json(
      {
        success: true,
        message: "Successfully joined the waitlist",
        email,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("[Waitlist] Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
