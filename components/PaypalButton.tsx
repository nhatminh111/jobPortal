"use client";
import React from "react";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";

interface PaypalButtonProps {
  price: number;
  onSuccess?: () => Promise<void>;
  disabled?: boolean;
}

const PAYPAL_CLIENT_ID = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || "test";
const initialOptions = {
  clientId: PAYPAL_CLIENT_ID,
  currency: "USD",
  intent: "capture",
  components: ["buttons"],
  locale: "en_US",
};

export default function PaypalButton({ price, onSuccess, disabled }: PaypalButtonProps) {
  if (disabled) {
    return (
      <div className="w-full h-[55px] bg-muted rounded-md flex items-center justify-center">
        <span className="text-sm text-muted-foreground">Processing payment...</span>
      </div>
    );
  }

  return (
    <div className="w-full space-y-4">
      <PayPalScriptProvider options={initialOptions}>
        <div className="rounded-lg overflow-hidden bg-white dark:bg-slate-800">
          <PayPalButtons
            style={{ layout: "vertical", color: "gold", shape: "rect", label: "pay", height: 55 }}
            createOrder={async (data, actions) => {
              return await actions.order.create({
                intent: "CAPTURE",
                purchase_units: [
                  { amount: { currency_code: "USD", value: price.toString() }, description: "Job Winner Features" },
                ],
              });
            }}
            onApprove={async (data, actions) => {
              const order = await actions.order?.capture();
              if (order && onSuccess) await onSuccess();
            }}
            onError={() => alert("Payment failed. Please try again.")}
            onCancel={() => alert("Transaction cancelled.")}
          />
        </div>
      </PayPalScriptProvider>
    </div>
  );
} 