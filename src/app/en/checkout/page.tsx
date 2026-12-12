import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { CheckoutForm } from "@/components/shop/checkout-form";
import { effectiveCommerceMode } from "@/lib/env";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <div className="on-paper min-h-[80vh]"><Container className="pb-24 pt-24 lg:pt-32">
      <Breadcrumbs home={{ label: "Home", href: "/en" }} items={[{ label: "Cart", href: "/en/cart" }, { label: "Checkout", href: "/en/checkout" }]} />
      <h1 className="t-display mt-8">Checkout</h1>
      <div className="mt-10"><CheckoutForm live={effectiveCommerceMode() === "live"} /></div>
    </Container></div>
  );
}
