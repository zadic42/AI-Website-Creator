"use server"

import connectDB from "@/lib/mongodb";

import Website from "@/models/Website";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

export async function createWebsite(formData: any) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  await connectDB();

  const website = await Website.create({
    userId,
    ...formData,
  });

  revalidatePath("/dashboard");
  return JSON.parse(JSON.stringify(website));
}

export async function getUserWebsites() {
  const { userId } = await auth();
  if (!userId) return [];

  await connectDB();
  const websites = await Website.find({ userId }).sort({ createdAt: -1 });
  return JSON.parse(JSON.stringify(websites));
}

export async function deleteWebsite(id: string) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  await connectDB();
  await Website.deleteOne({ _id: id, userId });
  revalidatePath("/dashboard");
}
