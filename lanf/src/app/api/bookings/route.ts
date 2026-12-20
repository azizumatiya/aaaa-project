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

    let bookings

    if (session.user?.role === "ADMIN") {
      // Admin can see all bookings
      bookings = await db.booking.findMany({
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              phone: true
            }
          },
          technician: {
            include: {
              user: {
                select: {
                  id: true,
                  name: true,
                  email: true,
                  phone: true
                }
              }
            }
          },
          service: true,
          address: true,
          review: true,
          payment: true
        },
        orderBy: {
          createdAt: "desc"
        }
      })
    } else if (session.user?.role === "USER") {
      // Users can see their own bookings
      bookings = await db.booking.findMany({
        where: {
          userId: session.user.id
        },
        include: {
          technician: {
            include: {
              user: {
                select: {
                  id: true,
                  name: true,
                  email: true,
                  phone: true
                }
              }
            }
          },
          service: true,
          address: true,
          review: true,
          payment: true
        },
        orderBy: {
          createdAt: "desc"
        }
      })
    } else if (session.user?.role === "TECHNICIAN") {
      // Technicians can see bookings assigned to them
      bookings = await db.booking.findMany({
        where: {
          technicianId: session.user.id
        },
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              phone: true
            }
          },
          service: true,
          address: true,
          review: true,
          payment: true
        },
        orderBy: {
          createdAt: "desc"
        }
      })
    } else {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
    }

    return NextResponse.json(bookings)
  } catch (error) {
    console.error("Error fetching bookings:", error)
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session || session.user?.role !== "USER") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
    }

    const { serviceId, technicianId, addressId, scheduledAt, notes } = await request.json()

    // Get service details
    const service = await db.service.findUnique({
      where: { id: serviceId },
      include: {
        technician: true
      }
    })

    if (!service) {
      return NextResponse.json(
        { message: "Service not found" },
        { status: 404 }
      )
    }

    // Create booking
    const booking = await db.booking.create({
      data: {
        userId: session.user.id,
        technicianId,
        serviceId,
        addressId,
        scheduledAt: new Date(scheduledAt),
        totalPrice: service.price || 0,
        notes: notes || "",
        status: "PENDING"
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true
          }
        },
        technician: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
                phone: true
              }
            }
          }
        },
        service: true,
        address: true
      }
    })

    return NextResponse.json(
      { message: "Booking created successfully", booking },
      { status: 201 }
    )
  } catch (error) {
    console.error("Error creating booking:", error)
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    )
  }
}