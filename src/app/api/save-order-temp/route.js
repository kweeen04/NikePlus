import { NextResponse } from "next/server";
import TempOrder from "@/models/TempOrder";
import CommonUtil from "@/common/commonUtils";

export const POST = async (request) => {
  try {
    await CommonUtil.connectDB();
    const orderData = await request.json();

    if (!orderData.userInfo || !orderData.orderInfo || !orderData.products?.length) {
      return new NextResponse("Invalid order data", { status: 400 });
    }

    const tempOrder = await TempOrder.create(orderData);
    return new NextResponse(
      JSON.stringify({ tempOrderId: tempOrder._id }),
      { status: 200 }
    );
  } catch (error) {
    console.error("Error saving temporary order:", error);
    return new NextResponse("Failed to save order temporarily", { status: 500 });
  }
};

export const GET = async (request) => {
  const { searchParams } = new URL(request.url);
  const tempOrderId = searchParams.get("id");

  try {
    await CommonUtil.connectDB();
    const tempOrder = await TempOrder.findById(tempOrderId);
    if (!tempOrder) {
      return new NextResponse("Temporary order not found", { status: 404 });
    }
    return new NextResponse(JSON.stringify(tempOrder), { status: 200 });
  } catch (error) {
    console.error("Error retrieving temporary order:", error);
    return new NextResponse("Failed to retrieve order", { status: 500 });
  }
};

export const DELETE = async (request) => {
  const { searchParams } = new URL(request.url);
  const tempOrderId = searchParams.get("id");

  try {
    await CommonUtil.connectDB();

    const deletedOrder = await TempOrder.findByIdAndDelete(tempOrderId);
    if (!deletedOrder) {
      return new NextResponse("Temporary order not found", { status: 404 });
    }

    return new NextResponse("Temporary order deleted successfully", { status: 200 });
  } catch (error) {
    console.error("Error deleting temporary order:", error);
    return new NextResponse("Failed to delete order", { status: 500 });
  }
};
