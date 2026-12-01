import type { Metadata } from "next";
import { LegalDocument } from "@/app/legal/LegalDocument";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Read the terms that apply when you access or use Business Consulting School's website and services.",
};

export default function TermsOfUsePage() {
  return (
    <LegalDocument
      title="Terms of Use"
      eyebrow="Clear expectations. Confident decisions."
      description="Please review the terms that govern access to and use of the Business Consulting School website and services."
      fileName="BUSINESS_CONSULTING_SCHOOL_TERMS_OF_USE.md"
      documentId="terms-of-use"
    />
  );
}
