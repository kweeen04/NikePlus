// components/paypal.js
"use client";
import React, { useContext } from "react";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { CreateOrder } from "@/services/orderService";
import CommonUtil from "@/common/commonUtils";
import { CartContext } from "@/context/Provider/CartContext";

function PaypalButton({ price, onSuccess, onError }) {
  return (
    <PayPalScriptProvider
      options={{
        "client-id": "ARYI_H9cVv4NbfslyZ24d3keT4RO0QLs6on2sPS4oNOZoDIE1Gy1i405HflcAP9pwTLNLoM-QDaV01gN",
        currency: "USD",
      }}
    >
      <PayPalButtons
        createOrder={(data, actions) => {
          return actions.order.create({
            purchase_units: [
              {
                amount: {
                  value: price.toString(),
                  currency_code: "USD",
                },
              },
            ],
          });
        }}
        onApprove={async (data, actions) => {
          try {
            const details = await actions.order.capture();
            toast.success(
              `Transaction completed by ${details.payer.name.given_name}!`
            );
            if (onSuccess) {
              onSuccess(details);
            }
          } catch (error) {
            toast.error("Transaction failed. Please try again.");
            if (onError) {
              onError(error);
            }
          }
        }}
        onError={(error) => {
          toast.error("Transaction failed. Please try again.");
          if (onError) {
            onError(error);
          }
        }}
        onCancel={() => {
          toast.error("Transaction canceled.");
        }}
      />
    </PayPalScriptProvider>
  );
}

export default function PaypalButtonWrapper({ price, tempOrderId, tempOrder }) {
  const router = useRouter();
  const { removeProduct, clearCart } = useContext(CartContext);

  const handlePaymentSuccess = async () => {
    if (!tempOrder || !tempOrderId) {
      toast.error("No order data available.");
      return;
    }

    try {
      // Update payment status
      const updatedOrderData = {
        ...tempOrder,
        orderInfo: {
          ...tempOrder.orderInfo,
          paymentStatus: "Paid",
        },
      };

      // Create final order
      const orderResponse = await CreateOrder(updatedOrderData);

      // Update stock
      const stockUpdates = tempOrder.products.map((product) => ({
        productId: product._id,
        colorId: product.colorId,
        quantity: product.quantity,
      }));

      const stockResponse = await fetch("/api/product/update-stock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(stockUpdates),
      });

      if (!stockResponse.ok) {
        await fetch(`/api/order/cancel/${orderResponse.id}`, { method: "POST" });
        const errorText = await stockResponse.text();
        throw new Error(errorText || "Insufficient stock. Order cancelled.");
      }

      // Update cachedProducts (no cartProduct clearing)
      const cachedProducts = CommonUtil.getStorageValue("cachedProducts", {});
      tempOrder.products.forEach((product) => {
        if (cachedProducts[product._id]) {
          const spec = cachedProducts[product._id].specs.find(
            (s) => s.colorId === product.colorId
          );
          if (spec) {
            spec.quantity = Math.max(0, spec.quantity - product.quantity);
          }
        }
      });
      CommonUtil.setStorageValue("cachedProducts", cachedProducts);

      // // Remove all products from cart (clear cart)
      // tempOrder.products.forEach((product) => {
      //   removeProduct(product._id, product.size, product.colorId);
      // });

      clearCart();

      // Delete temporary order
      await fetch(`/api/save-order-temp?id=${tempOrderId}`, {
        method: "DELETE",
      });

      toast.success("Payment and order successful!");
      router.push("/order/summary");
    } catch (error) {
      console.error("Payment processing error:", error);
      toast.error("Order failed: " + error.message);
    }
  };

  return (
    <PaypalButton
      price={price}
      onSuccess={handlePaymentSuccess}
      onError={(error) => {
        toast.error("Payment failed: " + error.message);
      }}
    />
  );
}
