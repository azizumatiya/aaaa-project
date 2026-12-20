import { NextResponse } from "next/server";
import connectDB from "@/utils/db";
import ServiceCategory from "@/models/ServiceCategory";

export async function GET() {
  try {
    await connectDB();

    const categories = await ServiceCategory.find({}).lean();

    // For each category, count providers and get average price
    const categoriesWithStats = await Promise.all(
      categories.map(async (category) => {
        const Provider = (await import("@/models/Provider")).default;
        
        const providers = await Provider.find({
          categories: category._id,
        }).lean();
        
        const providerCount = providers.length;
        
        // Calculate average price
        let totalPrice = 0;
        let priceCount = 0;
        
        providers.forEach(provider => {
          if (provider.pricing && provider.pricing.length > 0) {
            provider.pricing.forEach((priceItem: any) => {
              totalPrice += priceItem.price;
              priceCount++;
            });
          }
        });
        
        const averagePrice = priceCount > 0 
          ? `₹${Math.round(totalPrice / priceCount)}` 
          : "₹0";
        
        return {
          id: category._id,
          name: category.name,
          icon: category.icon,
          description: category.description,
          providerCount,
          averagePrice,
        };
      })
    );

    return NextResponse.json({
      success: true,
      data: categoriesWithStats,
    });
  } catch (err: any) {
    console.error("GET /api/categories ERROR:", err);
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}