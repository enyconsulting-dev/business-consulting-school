/**
 * Unified webhook submission handler for lead capture forms.
 * Sends data to LeadConnector webhook.
 * Uses environment variable NEXT_PUBLIC_WEBHOOK_URL
 */


const WEBHOOK_URL = process.env.NEXT_PUBLIC_WEBHOOK_URL;

export async function submitToWebhook(data: Record<string, string | number | boolean | undefined>) {
  if (!WEBHOOK_URL) {
    console.error("NEXT_PUBLIC_WEBHOOK_URL environment variable not configured");
    return false;
  }

  try {
    const response = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...data,
        timestamp: new Date().toISOString(),
        source: process.env.NEXT_PUBLIC_DEFAULT_SOURCE || "BCS",
      }),
    });

    // 204 No Content is the expected success response from LeadConnector
    if (response.status === 204 || response.ok) {
      return true;
    }

    console.error("Webhook submission failed check log:", response.status, response.statusText);
    return false;
  } catch (error) {
    console.error("Error submitting to webhook: check log for more info", error);
    return false;
  }
}


// 