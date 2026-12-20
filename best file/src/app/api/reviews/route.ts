import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const businessId = searchParams.get('businessId')
    const userId = searchParams.get('userId')
    const rating = searchParams.get('rating')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')

    let whereClause: any = {}

    if (businessId) {
      whereClause.businessId = businessId
    }

    if (userId) {
      whereClause.userId = userId
    }

    if (rating) {
      whereClause.rating = parseInt(rating)
    }

    const total = await db.review.count({
      where: whereClause
    })

    const reviews = await db.review.findMany({
      where: whereClause,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        business: {
          select: {
            id: true,
            name: true,
            slug: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      },
      skip: (page - 1) * limit,
      take: limit
    })

    return NextResponse.json({
      success: true,
      data: reviews,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })

  } catch (error) {
    console.error('Reviews API error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { rating, comment, userId, businessId } = body

    // Validate required fields
    if (!rating || !userId || !businessId) {
      return NextResponse.json(
        { success: false, error: 'Rating, user ID, and business ID are required' },
        { status: 400 }
      )
    }

    // Validate rating range
    if (rating < 1 || rating > 5) {
      return NextResponse.json(
        { success: false, error: 'Rating must be between 1 and 5' },
        { status: 400 }
      )
    }

    // Check if user has already reviewed this business
    const existingReview = await db.review.findUnique({
      where: {
        userId_businessId: {
          userId,
          businessId
        }
      }
    })

    if (existingReview) {
      return NextResponse.json(
        { success: false, error: 'You have already reviewed this business' },
        { status: 409 }
      )
    }

    // Check if business exists
    const business = await db.business.findUnique({
      where: { id: businessId }
    })

    if (!business) {
      return NextResponse.json(
        { success: false, error: 'Business not found' },
        { status: 404 }
      )
    }

    // Check if user exists
    const user = await db.user.findUnique({
      where: { id: userId }
    })

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      )
    }

    const review = await db.review.create({
      data: {
        rating,
        comment: comment || '',
        userId,
        businessId
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        business: {
          select: {
            id: true,
            name: true,
            slug: true
          }
        }
      }
    })

    // Update business rating
    const allReviews = await db.review.findMany({
      where: { businessId },
      select: { rating: true }
    })

    const avgRating = allReviews.reduce((sum, review) => sum + review.rating, 0) / allReviews.length

    await db.business.update({
      where: { id: businessId },
      data: { rating: Math.round(avgRating * 10) / 10 }
    })

    return NextResponse.json({
      success: true,
      data: review
    })

  } catch (error) {
    console.error('Create review API error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, rating, comment } = body

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Review ID is required' },
        { status: 400 }
      )
    }

    if (rating && (rating < 1 || rating > 5)) {
      return NextResponse.json(
        { success: false, error: 'Rating must be between 1 and 5' },
        { status: 400 }
      )
    }

    const review = await db.review.update({
      where: { id },
      data: {
        ...(rating && { rating }),
        ...(comment !== undefined && { comment })
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        business: {
          select: {
            id: true,
            name: true,
            slug: true
          }
        }
      }
    })

    // Update business rating
    const allReviews = await db.review.findMany({
      where: { businessId: review.businessId },
      select: { rating: true }
    })

    const avgRating = allReviews.reduce((sum, review) => sum + review.rating, 0) / allReviews.length

    await db.business.update({
      where: { id: review.businessId },
      data: { rating: Math.round(avgRating * 10) / 10 }
    })

    return NextResponse.json({
      success: true,
      data: review
    })

  } catch (error) {
    console.error('Update review API error:', error)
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
        { success: false, error: 'Review ID is required' },
        { status: 400 }
      )
    }

    // Get review before deletion to update business rating
    const review = await db.review.findUnique({
      where: { id },
      select: { businessId: true }
    })

    if (!review) {
      return NextResponse.json(
        { success: false, error: 'Review not found' },
        { status: 404 }
      )
    }

    await db.review.delete({
      where: { id }
    })

    // Update business rating
    const allReviews = await db.review.findMany({
      where: { businessId: review.businessId },
      select: { rating: true }
    })

    if (allReviews.length > 0) {
      const avgRating = allReviews.reduce((sum, review) => sum + review.rating, 0) / allReviews.length
      await db.business.update({
        where: { id: review.businessId },
        data: { rating: Math.round(avgRating * 10) / 10 }
      })
    } else {
      await db.business.update({
        where: { id: review.businessId },
        data: { rating: 0 }
      })
    }

    return NextResponse.json({
      success: true,
      message: 'Review deleted successfully'
    })

  } catch (error) {
    console.error('Delete review API error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}