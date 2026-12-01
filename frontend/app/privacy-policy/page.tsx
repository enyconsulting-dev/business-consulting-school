import type { Metadata } from "next";
import { LegalDocument } from "@/app/legal/LegalDocument";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Learn how Business Consulting School collects, uses, and protects personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalDocument
      title="Privacy Policy"
      eyebrow="Your information. Our responsibility."
      description="Understand what personal information we collect, how we use it, and the rights and choices available to you."
      fileName="Business_Consulting_School_Privacy_Policy.md"
      documentId="privacy-policy"
    />
  );
}
