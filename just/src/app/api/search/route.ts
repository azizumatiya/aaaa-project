import { NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get("q")
    const category = searchParams.get("category")
    const location = searchParams.get("location")
    const minRating = searchParams.get("minRating")
    const maxPrice = searchParams.get("maxPrice")

    let whereClause: any = {
      technician: {
        isAvailable: true,
        isVerified: true
      },
      isActive: true
    }

    // Search by query (service name, description, technician name)
    if (query) {
      whereClause.OR = [
        {
          name: {
            contains: query,
            mode: "insensitive"
          }
        },
        {
          description: {
            contains: query,
            mode: "insensitive"
          }
        },
        {
          technician: {
            user: {
              name: {
                contains: query,
                mode: "insensitive"
              }
            }
          }
        }
      ]
    }

    // Filter by category
    if (category && category !== "All Categories") {
      whereClause.category = {
        name: {
          equals: category,
          mode: "insensitive"
        }
      }
    }

    // Filter by minimum rating
    if (minRating) {
      whereClause.technician.reviews = {
        some: {
          rating: {
            gte: parseFloat(minRating)
          }
        }
      }
    }

    // Filter by maximum price
    if (maxPrice) {
      whereClause.price = {
        lte: parseFloat(maxPrice)
      }
    }

    const services = await db.service.findMany({
      where: whereClause,
      include: {
        category: {
          select: {
            id: true,
            name: true,
            icon: true
          }
        },
        technician: {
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
            reviews: {
              select: {
                id: true,
                rating: true,
                comment: true,
                createdAt: true
              }
            }
          }
        },
        bookings: {
          select: {
            id: true,
            status: true,
            scheduledAt: true
          }
        }
      },
      orderBy: [
        {
          technician: {
            reviews: {
              _count: "desc"
            }
          }
        },
        {
          createdAt: "desc"
        }
      ]
    })

    // Calculate average rating for each technician
    const servicesWithRating = services.map(service => {
      const reviews = service.technician.reviews
      const avgRating = reviews.length > 0 
        ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length 
        : 0
      
      return {
        ...service,
        technician: {
          ...service.technician,
          averageRating: avgRating,
          totalReviews: reviews.length
        }
      }
    })

    return NextResponse.json(servicesWithRating)
  } catch (error) {
    console.error("Error searching services:", error)
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    )
  }
}