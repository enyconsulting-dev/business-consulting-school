/**
 * Unified webhook submission handler for lead capture forms.
 * Sends data to LeadConnector webhook.
 */

const WEBHOOK_URL = "https://services.leadconnectorhq.com/hooks/Qum6zwDsfvHsbXiehFQR/webhook-trigger/oRMlNPnXosPYJahWX1bL";

export async function submitToWebhook(data: Record<string, any>) {
  try {
    const response = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...data,
        timestamp: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      console.error("Webhook submission failed:", response.statusText);
      return false;
    }

    return true;
  } catch (error) {
    console.error("Error submitting to webhook:", error);
    return false;
  }
}


// 