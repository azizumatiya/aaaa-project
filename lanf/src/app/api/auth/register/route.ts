import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { UserRole } from "@prisma/client"

export async function POST(request: Request) {
  try {
    const { name, email, password, role, phone } = await request.json()

    // Check if user already exists
    const existingUser = await db.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      return NextResponse.json(
        { message: "User already exists" },
        { status: 400 }
      )
    }

    // Create new user
    const user = await db.user.create({
      data: {
        name,
        email,
        phone,
        role: role as UserRole,
      }
    })

    // If role is TECHNICIAN, create technician profile
    if (role === "TECHNICIAN") {
      await db.technician.create({
        data: {
          userId: user.id,
          businessName: name,
          description: "",
          experience: 0,
          hourlyRate: 0,
          isAvailable: true,
          isVerified: false,
        }
      })
    }

    return NextResponse.json(
      { message: "User created successfully", userId: user.id },
      { status: 201 }
    )
  } catch (error) {
    console.error("Registration error:", error)
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    )
  }
}