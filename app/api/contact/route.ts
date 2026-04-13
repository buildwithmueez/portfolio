import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, projectType, budget, timeline, description } = body;

    if (!name || !email || !description) {
      return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.log("⚠️  No RESEND_API_KEY — logging submission:", { name, email, projectType });
      return NextResponse.json({ success: true });
    }

    const { Resend } = await import("resend");
    const resend = new Resend(apiKey);

    const { data, error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "mueezs005@gmail.com",
      replyTo: email,
      subject: `New inquiry from ${name} — ${projectType}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto">
          <h2 style="color:#0F1E35">New project inquiry</h2>
          <table style="width:100%;border-collapse:collapse">
            <tr><td style="padding:8px 0;color:#666;width:120px">Name</td><td style="padding:8px 0;font-weight:600">${name}</td></tr>
            <tr><td style="padding:8px 0;color:#666">Email</td><td style="padding:8px 0"><a href="mailto:${email}">${email}</a></td></tr>
            <tr><td style="padding:8px 0;color:#666">Project type</td><td style="padding:8px 0">${projectType}</td></tr>
            <tr><td style="padding:8px 0;color:#666">Budget</td><td style="padding:8px 0">${budget}</td></tr>
            <tr><td style="padding:8px 0;color:#666">Timeline</td><td style="padding:8px 0">${timeline}</td></tr>
          </table>
          <hr style="margin:16px 0;border:none;border-top:1px solid #eee"/>
          <h3 style="color:#0F1E35">Project description</h3>
          <p style="color:#333;line-height:1.6;white-space:pre-wrap">${description}</p>
        </div>
      `,
    });

    if (error) {
      console.error("❌ Resend error:", JSON.stringify(error));
      return NextResponse.json({ error: "Failed to send email." }, { status: 500 });
    }

    console.log("✅ Email sent, id:", data?.id);
    return NextResponse.json({ success: true });

  } catch (err) {
    console.error("❌ Contact route exception:", err);
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}
