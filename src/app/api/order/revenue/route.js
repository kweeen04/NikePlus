// /app/api/orders/revenue/route.js
import { NextResponse } from "next/server";
import CommonUtil from "@/common/commonUtils";
import Order from "@/models/Order";
import moment from "moment";

export const GET = async (request) => {
  const { searchParams } = new URL(request.url);
  const weeks = parseInt(searchParams.get("weeks")) || 1;
  const startDate = moment().subtract(weeks * 7 - 1, "days").startOf("day").toDate();

  try {
    await CommonUtil.connectDB();

    const orders = await Order.find({ createdAt: { $gte: startDate } });

    const revenueMap = new Map();
    orders.forEach((order) => {
      const day = moment(order.createdAt).format("YYYY-MM-DD");
      const revenue = parseFloat(order.orderInfo.totalPrice || 0);
      revenueMap.set(day, (revenueMap.get(day) || 0) + revenue);
    });

    const result = Array.from({ length: weeks * 7 }).map((_, i) => {
      const date = moment().subtract(weeks * 7 - 1 - i, "days").format("YYYY-MM-DD");
      return { date, revenue: revenueMap.get(date) || 0 };
    });

    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    return new NextResponse("Error generating revenue report", { status: 500 });
  }
};
