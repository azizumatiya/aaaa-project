import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { db } from "@/lib/db"

export async function GET() {
  try {
    const categories = await db.serviceCategory.findMany({
      include: {
        services: {
          select: {
            id: true,
            name: true,
            price: true,
            isActive: true
          }
        }
      },
      where: {
        isActive: true
      },
      orderBy: {
        name: "asc"
      }
    })

    return NextResponse.json(categories)
  } catch (error) {
    console.error("Error fetching categories:", error)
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

    const { name, description, icon } = await request.json()

    // Check if category already exists
    const existingCategory = await db.serviceCategory.findUnique({
      where: { name }
    })

    if (existingCategory) {
      return NextResponse.json(
        { message: "Category already exists" },
        { status: 400 }
      )
    }

    // Create category
    const category = await db.serviceCategory.create({
      data: {
        name,
        description,
        icon,
        isActive: true
      }
    })

    return NextResponse.json(
      { message: "Category created successfully", category },
      { status: 201 }
    )
  } catch (error) {
    console.error("Error creating category:", error)
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    )
  }
}