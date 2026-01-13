import { NextResponse } from "next/server";
import User from "@/models/User";
import CommonUtil from "@/common/commonUtils";

export const POST = async (request, { params }) => {
  const { id } = params;

  try {
    await CommonUtil.connectDB();
    const user = await User.findByIdAndUpdate(id, { $set: { banned: false } }, { new: true });

    if (!user) {
      return new NextResponse(JSON.stringify({ error: "User not found" }), { status: 404 });
    }
    return new NextResponse(JSON.stringify({ message: "User has been unbanned" }), { status: 200 });
  } catch (err) {
    console.error("Database error:", err);
    return new NextResponse(JSON.stringify({ error: "Database error" }), { status: 500 });
  }
};
