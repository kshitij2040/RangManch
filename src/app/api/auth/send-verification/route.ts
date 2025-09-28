import { NextResponse } from "next/server";
import { db } from "~/lib/db";
import crypto from "crypto";

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    // Check if user exists
    const user = await db.user.findUnique({
      where: { email },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    if (user.emailVerified) {
      return NextResponse.json({ message: "Email already verified" }, { status: 200 });
    }

    // Generate verification token
    const token = crypto.randomBytes(32).toString("hex");
    const expires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

    // Update user with verification token
    await db.user.update({
      where: { email },
      data: {
        emailVerificationToken: token,
        emailVerificationExpires: expires,
      },
    });

    // In a real app, you would send an email here
    // For demo purposes, we'll just return the token
    console.log(`Email verification token for ${email}: ${token}`);
    
    // Simulate sending email (in production, use a real email service)
    const verificationUrl = `${process.env.NEXTAUTH_URL}/auth/verify-email?token=${token}`;
    console.log(`Verification URL: ${verificationUrl}`);

    return NextResponse.json({ 
      message: "Verification email sent",
      // Remove this in production - only for demo
      verificationUrl 
    });
  } catch (error) {
    console.error("Email verification request error:", error);
    return NextResponse.json(
      { error: "Failed to send verification email" },
      { status: 500 }
    );
  }
}