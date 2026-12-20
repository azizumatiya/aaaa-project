// src/app/api/providers/route.ts

import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/utils/db";
import Provider from "@/models/Provider";

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);

    const category = searchParams.get("category");
    const city = searchParams.get("city");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const status = searchParams.get("status");

    // ---------------------------------------
    // STEP 1: BASIC QUERY
    // ---------------------------------------
    let query: any = {};

    if (category) query.categories = { $in: [category] };

    if (city) query["address.city"] = { $regex: city, $options: "i" };

    if (status === "online") query.online = true;
    if (status === "offline") query.online = false;

    // Fetch providers
    let providers: any[] = await Provider.find(query)
      .select("-__v -password")
      .lean();

    // ---------------------------------------
    // STEP 2: PRICE FILTERING
    // ---------------------------------------
    if (minPrice || maxPrice) {
      const minVal = minPrice ? Number(minPrice) : null;
      const maxVal = maxPrice ? Number(maxPrice) : null;

      providers = providers.filter((provider: any) => {
        if (!provider.pricing || provider.pricing.length === 0) return false;

        const prices = provider.pricing.map((p: any) => p.price);
        const min = Math.min(...prices);
        const max = Math.max(...prices);

        if (minVal !== null && max < minVal) return false;
        if (maxVal !== null && min > maxVal) return false;

        return true;
      });
    }

    // ---------------------------------------
    // NO STEP 3 - RATING REMOVED COMPLETELY
    // ---------------------------------------

    // ---------------------------------------
    // RETURN RESPONSE
    // ---------------------------------------
    return NextResponse.json({
      success: true,
      data: providers,
    });
  } catch (err: any) {
    console.error("GET /api/providers ERROR:", err.message);

    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}
