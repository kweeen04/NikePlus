// pages/order/payment.js
"use client";
import React, { useEffect, useState } from "react";
import PaypalButtonWrapper from "./paypal";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";

const VND_TO_USD_RATE = 25;

export default function PaymentPage() {
  const [price, setPrice] = useState(0);
  const [tempOrder, setTempOrder] = useState(null);
  const [tempOrderId, setTempOrderId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const fetchTempOrder = async () => {
      setIsLoading(true);
      const orderId = searchParams.get("tempOrderId");
      if (!orderId) {
        toast.error("Invalid order ID. Please try again.");
        router.push("/marketplace/cart");
        return;
      }

      try {
        const response = await fetch(`/api/save-order-temp?id=${orderId}`);
        if (!response.ok) {
          throw new Error(`Failed to retrieve order: ${response.statusText}`);
        }
        const orderData = await response.json();
        if (!orderData?.orderInfo?.totalPrice) {
          throw new Error("Invalid order data received.");
        }
        setTempOrder(orderData);
        setTempOrderId(orderId);
        const totalPrice = orderData.orderInfo.totalPrice;
        const priceInUSD = (totalPrice / VND_TO_USD_RATE).toFixed(2);
        setPrice(priceInUSD);
      } catch (error) {
        console.error("Error fetching temporary order:", error);
        toast.error(`Failed to load order: ${error.message}`);
        router.push("/marketplace/cart");
      } finally {
        setIsLoading(false);
      }
    };

    fetchTempOrder();
  }, [searchParams, router]);

  return (
    <div className="bg-white">
      <div className="px-6 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
            Finish Your Order
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-600">
            Pay with PayPal for a safe, easy, and quick checkout.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            {isLoading ? (
              <p className="text-gray-600">Loading order details...</p>
            ) : price > 0 && tempOrder && tempOrderId ? (
              <PaypalButtonWrapper
                price={price}
                tempOrderId={tempOrderId}
                tempOrder={tempOrder}
              />
            ) : (
              <p className="text-red-600">Unable to load order details.</p>
            )}
            <Link
              href="/marketplace/cart"
              className="text-sm font-semibold text-gray-900 hover:text-gray-700"
            >
              Cancel <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}