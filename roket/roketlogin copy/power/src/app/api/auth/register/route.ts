import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import User from "@/models/User";
import { connectDB } from "@/utils/db";

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();

    const { fullName, email, phone, password, role } = body;

    const exists = await User.findOne({ email });
    if (exists) return NextResponse.json({ error: "User already exists" }, { status: 400 });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      fullName,
      email,
      phone,
      password: hashedPassword,
      role
    });

    return NextResponse.json({ success: true, user });
  } catch (e) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
