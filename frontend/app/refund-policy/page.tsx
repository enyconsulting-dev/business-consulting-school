import type { Metadata } from "next";
import { LegalDocument } from "@/app/legal/LegalDocument";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Review refund eligibility, request requirements, and processing information for Business Consulting School purchases.",
};

export default function RefundPolicyPage() {
  return (
    <LegalDocument
      title="Refund Policy"
      eyebrow="Purchase with clarity."
      description="Review when a refund may be available, how to submit a request, and what to expect from our review."
      fileName="BUSINESS_CONSULTING_SCHOOL_TERMS_OF_USE.md"
      documentId="refund-policy"
      refundSectionOnly
    />
  );
}
