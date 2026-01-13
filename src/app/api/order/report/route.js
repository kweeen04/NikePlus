import { NextResponse } from "next/server";
import Order from "@/models/Order";
import CommonUtil from "@/common/commonUtils";

// GET /api/orders/report
export const GET = async () => {
  try {
    await CommonUtil.connectDB();

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6); // including today

    const orders = await Order.aggregate([
      {
        $match: {
          createdAt: { $gte: sevenDaysAgo },
        },
      },
      {
        $group: {
          _id: {
            $dateToString: { format: "%Y-%m-%d", date: "$createdAt" },
          },
          totalRevenue: {
            $sum: { $toDouble: "$orderInfo.totalPrice" },
          },
        },
      },
      {
        $sort: { _id: 1 },
      },
    ]);

    return new NextResponse(JSON.stringify(orders), { status: 200 });
  } catch (err) {
    return new NextResponse(`Database Error: ${err}`, { status: 500 });
  }
};
