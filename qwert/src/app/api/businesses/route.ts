import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    const slug = searchParams.get('slug')
    const category = searchParams.get('category')
    const featured = searchParams.get('featured')
    const verified = searchParams.get('verified')
    const limit = parseInt(searchParams.get('limit') || '10')
    const page = parseInt(searchParams.get('page') || '1')

    // If specific business is requested
    if (id) {
      const business = await db.business.findUnique({
        where: { id },
        include: {
          category: true,
          owner: {
            select: {
              id: true,
              name: true,
              email: true,
              phone: true
            }
          },
          reviews: {
            include: {
              user: {
                select: {
                  id: true,
                  name: true
                }
              }
            },
            orderBy: {
              createdAt: 'desc'
            }
          },
          photos: {
            orderBy: {
              createdAt: 'desc'
            }
          },
          _count: {
            select: {
              reviews: true,
              photos: true
            }
          }
        }
      })

      if (!business) {
        return NextResponse.json(
          { success: false, error: 'Business not found' },
          { status: 404 }
        )
      }

      // Calculate average rating
      const avgRating = business.reviews.length > 0 
        ? business.reviews.reduce((sum, review) => sum + review.rating, 0) / business.reviews.length 
        : 0

      return NextResponse.json({
        success: true,
        data: {
          ...business,
          avgRating: Math.round(avgRating * 10) / 10
        }
      })
    }

    if (slug) {
      const business = await db.business.findUnique({
        where: { slug },
        include: {
          category: true,
          owner: {
            select: {
              id: true,
              name: true,
              email: true,
              phone: true
            }
          },
          reviews: {
            include: {
              user: {
                select: {
                  id: true,
                  name: true
                }
              }
            },
            orderBy: {
              createdAt: 'desc'
            }
          },
          photos: {
            orderBy: {
              createdAt: 'desc'
            }
          },
          _count: {
            select: {
              reviews: true,
              photos: true
            }
          }
        }
      })

      if (!business) {
        return NextResponse.json(
          { success: false, error: 'Business not found' },
          { status: 404 }
        )
      }

      const avgRating = business.reviews.length > 0 
        ? business.reviews.reduce((sum, review) => sum + review.rating, 0) / business.reviews.length 
        : 0

      return NextResponse.json({
        success: true,
        data: {
          ...business,
          avgRating: Math.round(avgRating * 10) / 10
        }
      })
    }

    // Build where clause for listing
    let whereClause: any = {}

    if (category && category !== 'all') {
      whereClause.category = {
        slug: category
      }
    }

    if (featured === 'true') {
      whereClause.featured = true
    }

    if (verified === 'true') {
      whereClause.verified = true
    }

    // Get total count
    const total = await db.business.count({
      where: whereClause
    })

    // Get businesses with pagination
    const businesses = await db.business.findMany({
      where: whereClause,
      include: {
        category: {
          select: {
            name: true,
            slug: true
          }
        },
        reviews: {
          select: {
            rating: true
          }
        },
        _count: {
          select: {
            reviews: true
          }
        }
      },
      orderBy: {
        rating: 'desc'
      },
      skip: (page - 1) * limit,
      take: limit
    })

    const businessesWithRating = businesses.map(business => {
      const avgRating = business.reviews.length > 0 
        ? business.reviews.reduce((sum, review) => sum + review.rating, 0) / business.reviews.length 
        : 0

      return {
        ...business,
        avgRating: Math.round(avgRating * 10) / 10,
        reviewCount: business._count.reviews
      }
    })

    return NextResponse.json({
      success: true,
      data: businessesWithRating,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })

  } catch (error) {
    console.error('Businesses API error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      name, 
      slug, 
      description, 
      address, 
      phone, 
      email, 
      website, 
      categoryId, 
      ownerId,
      priceRange,
      openingHours,
      latitude,
      longitude 
    } = body

    // Validate required fields
    if (!name || !slug || !categoryId || !ownerId) {
      return NextResponse.json(
        { success: false, error: 'Name, slug, category, and owner are required' },
        { status: 400 }
      )
    }

    // Check if business already exists
    const existingBusiness = await db.business.findUnique({
      where: { slug }
    })

    if (existingBusiness) {
      return NextResponse.json(
        { success: false, error: 'Business with this slug already exists' },
        { status: 409 }
      )
    }

    const business = await db.business.create({
      data: {
        name,
        slug,
        description,
        address,
        phone,
        email,
        website,
        categoryId,
        ownerId,
        priceRange,
        openingHours,
        latitude,
        longitude
      },
      include: {
        category: {
          select: {
            name: true,
            slug: true
          }
        },
        owner: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    })

    return NextResponse.json({
      success: true,
      data: business
    })

  } catch (error) {
    console.error('Create business API error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, ...updateData } = body

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Business ID is required' },
        { status: 400 }
      )
    }

    const business = await db.business.update({
      where: { id },
      data: updateData,
      include: {
        category: {
          select: {
            name: true,
            slug: true
          }
        },
        owner: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    })

    return NextResponse.json({
      success: true,
      data: business
    })

  } catch (error) {
    console.error('Update business API error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Business ID is required' },
        { status: 400 }
      )
    }

    await db.business.delete({
      where: { id }
    })

    return NextResponse.json({
      success: true,
      message: 'Business deleted successfully'
    })

  } catch (error) {
    console.error('Delete business API error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}