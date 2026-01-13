import { NextResponse } from "next/server";
import Product from "@/models/Product";
import CommonUtil from "@/common/commonUtils";
import mongoose from "mongoose";

export const POST = async (request) => {
  try {
    await CommonUtil.connectDB();
    const updates = await request.json(); // Array of { productId, colorId, quantity }

    // Validate input
    if (!Array.isArray(updates) || updates.length === 0) {
      return new NextResponse("Invalid updates array", { status: 400 });
    }

    const session = await mongoose.startSession();
    try {
      await session.withTransaction(async () => {
        for (const update of updates) {
          const { productId, colorId, quantity } = update;

          // Validate fields
          if (!productId || !colorId || !quantity || quantity < 1) {
            throw new Error("Invalid update data");
          }

          // Find product
          const product = await Product.findById(productId).session(session);
          if (!product) {
            throw new Error(`Product ${productId} not found`);
          }

          // Find spec for colorId
          const spec = product.specs.find((s) => s.colorId === colorId);
          if (!spec) {
            throw new Error(`Color ${colorId} not found for product ${productId}`);
          }

          // Check stock
          if (spec.quantity < quantity) {
            throw new Error(
              `Insufficient stock for ${productId} (${colorId}): ${spec.quantity} available`
            );
          }

          // Update stock
          await Product.updateOne(
            { _id: productId, "specs.colorId": colorId },
            { $inc: { "specs.$.quantity": -quantity } },
            { session }
          );
        }
      });

      return new NextResponse("Stock updated successfully", { status: 200 });
    } finally {
      session.endSession();
    }
  } catch (error) {
    console.error("Error updating stock:", error);
    return new NextResponse(error.message, { status: 500 });
  }
};