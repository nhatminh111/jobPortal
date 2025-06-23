"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import PaypalButton from "@/components/PaypalButton";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function UnlockFeaturesPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handlePaymentSuccess = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/users/unlock-features", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok) throw new Error("Failed to unlock features");
      router.push("/thank-you");
    } catch {
      alert("Unlock failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="py-12 px-4 md:px-8 max-w-4xl mx-auto">
      <Card className="w-full max-w-2xl mx-auto border-2 border-primary/20">
        <CardHeader className="text-center space-y-4">
          <CardTitle className="text-3xl font-bold">Unlock Premium CV Features</CardTitle>
          <CardDescription className="text-lg">One-time payment to unlock all CV features</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="w-full max-w-sm mx-auto">
            <PaypalButton price={5} onSuccess={handlePaymentSuccess} disabled={isLoading} />
            <p className="text-center text-sm text-muted-foreground mt-4">Secure payment powered by PayPal</p>
          </div>
        </CardContent>
      </Card>
    </main>
  );
} 