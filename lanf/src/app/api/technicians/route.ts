import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { db } from "@/lib/db"

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
    }

    const technicians = await db.technician.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            avatar: true
          }
        },
        services: true,
        bookings: true,
        reviews: true,
        documents: true,
        availability: true
      },
      orderBy: {
        createdAt: "desc"
      }
    })

    return NextResponse.json(technicians)
  } catch (error) {
    console.error("Error fetching technicians:", error)
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session || session.user?.role !== "ADMIN") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
    }

    const { userId, businessName, description, experience, hourlyRate, isAvailable } = await request.json()

    // Check if technician profile already exists
    const existingTechnician = await db.technician.findUnique({
      where: { userId }
    })

    if (existingTechnician) {
      return NextResponse.json(
        { message: "Technician profile already exists" },
        { status: 400 }
      )
    }

    // Create technician profile
    const technician = await db.technician.create({
      data: {
        userId,
        businessName,
        description,
        experience: experience || 0,
        hourlyRate: hourlyRate || 0,
        isAvailable: isAvailable ?? true,
        isVerified: false,
      }
    })

    return NextResponse.json(
      { message: "Technician profile created successfully", technician },
      { status: 201 }
    )
  } catch (error) {
    console.error("Error creating technician:", error)
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    )
  }
}