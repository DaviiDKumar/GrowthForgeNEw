import { buildWhatsappHref, siteConfig } from "../config/site";

const REQUEST_TIMEOUT_MS = 12000;

/**
 * Opens WhatsApp chat in a new tab with an optional message drafted from form fields.
 */
export function openWhatsappChat(draft = {}) {
  const parts = [`Hi ${siteConfig.brandName},`];
  if (draft.name?.trim()) parts.push(`Name: ${draft.name.trim()}`);
  if (draft.email?.trim()) parts.push(`Email: ${draft.email.trim()}`);
  if (draft.work?.trim()) parts.push(`Work Needed: ${draft.work.trim()}`);
  if (draft.message?.trim()) parts.push(`Message: ${draft.message.trim()}`);

  const text =
    parts.length > 1
      ? parts.join("\n")
      : `Hi ${siteConfig.brandName}, I'd like to discuss a project.`;

  const href = buildWhatsappHref(text);
  window.open(href, "_blank", "noopener,noreferrer");
}

async function postWithTimeout(url, options) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } catch (err) {
    if (err?.name === "AbortError") {
      throw new Error(
        "Request timed out. Please try again or use Chat on WhatsApp."
      );
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

async function postJson(url, payload) {
  const response = await postWithTimeout(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));
  return { ok: response.ok, data };
}

/**
 * Sends a contact message directly to siteConfig.contact.deliveryEmail.
 * Priority:
 *  1. Web3Forms (when siteConfig.web3FormsAccessKey / VITE_WEB3FORMS_ACCESS_KEY is set)
 *  2. EmailJS (when VITE_EMAILJS_* keys are set)
 *  3. FormSubmit AJAX fallback targeting siteConfig.contact.deliveryEmail
 */
export async function submitContactMessage({ name, email, work = "", message }) {
  const cleanName = name.trim();
  const cleanEmail = email.trim();
  const cleanWork = work.trim() || "Not specified";
  const cleanMessage = message.trim();
  const recipientEmail =
    siteConfig.contact.deliveryEmail || siteConfig.contact.email;

  if (siteConfig.web3FormsAccessKey) {
    const { ok, data } = await postJson("https://api.web3forms.com/submit", {
      access_key: siteConfig.web3FormsAccessKey,
      subject: `New enquiry from ${cleanName} - ${siteConfig.brandName}`,
      from_name: `${siteConfig.brandName} Website`,
      name: cleanName,
      email: cleanEmail,
      "Work Needed": cleanWork,
      replyto: cleanEmail,
      message: cleanMessage,
      botcheck: "",
    });

    if (!ok || !data.success) {
      throw new Error(
        data.message || "Could not send your message. Please try Chat on WhatsApp."
      );
    }
    return data;
  }

  const emailJsService = import.meta.env?.VITE_EMAILJS_SERVICE_ID;
  const emailJsTemplate = import.meta.env?.VITE_EMAILJS_TEMPLATE_ID;
  const emailJsPublicKey = import.meta.env?.VITE_EMAILJS_PUBLIC_KEY;

  if (emailJsService && emailJsTemplate && emailJsPublicKey) {
    const response = await postWithTimeout(
      "https://api.emailjs.com/api/v1.0/email/send",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: emailJsService,
          template_id: emailJsTemplate,
          user_id: emailJsPublicKey,
          template_params: {
            to_email: recipientEmail,
            from_name: cleanName,
            from_email: cleanEmail,
            reply_to: cleanEmail,
            work: cleanWork,
            message: cleanMessage,
          },
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text().catch(() => "");
      throw new Error(
        errorText || "Could not send your message via EmailJS. Please try WhatsApp."
      );
    }
    return { success: true };
  }

  // Keep the literal "@" in the URL path; FormSubmit rejects "%40" on AJAX routes.
  const endpoint = `https://formsubmit.co/ajax/${recipientEmail.trim()}`;
  const { ok, data } = await postJson(endpoint, {
    name: cleanName,
    email: cleanEmail,
    work: cleanWork,
    message: cleanMessage,
    _subject: `New enquiry from ${cleanName} - ${siteConfig.brandName}`,
    _template: "table",
    _captcha: "false",
  });

  const isSuccess = ok && (data.success === true || data.success === "true");
  if (!isSuccess) {
    throw new Error(
      data.message || "Could not send your message. Please try Chat on WhatsApp."
    );
  }

  return data;
}
