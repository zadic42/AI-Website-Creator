import { generateWebsiteContent } from "@/lib/openai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const businessInfo = await req.json();
    const content = await generateWebsiteContent(businessInfo);
    return NextResponse.json(content);
  } catch (error) {
    console.error("AI Generation Error:", error);
    return NextResponse.json({ error: "Failed to generate content" }, { status: 500 });
  }
}
