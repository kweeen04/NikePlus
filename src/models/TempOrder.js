import mongoose from "mongoose";

const tempOrderSchema = new mongoose.Schema({
  userInfo: {
    userId: String,
    email: String,
    firstName: String,
    lastName: String,
    fullName: String,
    company: String,
    address: String,
    city: String,
    country: String,
    state: String,
    postalCode: String,
    phoneNumber: String,
  },
  orderInfo: {
    deliveryMethod: String,
    deliveryFee: Number,
    shippingStatus: String,
    paymentMethod: String,
    paymentStatus: String,
    totalPrice: Number,
  },
  products: [
    {
      _id: String,
      name: String,
      price: Number,
      quantity: Number,
      size: String,
      colorId: String,
      specs: [{ colorId: String, quantity: Number, imgList: [String] }],
    },
  ],
  createdAt: { type: Date, default: Date.now, expires: "24h" },
});

export default mongoose.models.TempOrder || mongoose.model("TempOrder", tempOrderSchema);