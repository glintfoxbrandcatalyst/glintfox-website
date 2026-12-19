"use server"

import nodemailer from "nodemailer"
import homeContent from "@/content/home.json"

export type ContactActionState = {
  status: "idle" | "success" | "error"
  message: string
  submissionId: number
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function sanitizeString(value: FormDataEntryValue | null, maxLength: number): string {
  if (typeof value !== "string") return ""
  return value.trim().slice(0, maxLength)
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

export async function submitContactForm(
  prevState: ContactActionState,
  formData: FormData
): Promise<ContactActionState> {
  const nextId = prevState.submissionId + 1

  // Honeypot trap for bots
  if (sanitizeString(formData.get("website"), 100)) {
    return {
      status: "success",
      message: homeContent.sections.contactForm.form.submittedNote,
      submissionId: nextId,
    }
  }

  const name = sanitizeString(formData.get("name"), 200)
  const email = sanitizeString(formData.get("email"), 254)
  const brand = sanitizeString(formData.get("brand"), 200)
  const interest = sanitizeString(formData.get("interest"), 200) || "General Inquiry"
  const message = sanitizeString(formData.get("message"), 5000)

  if (!name) {
    return {
      status: "error",
      message: "Please enter your name.",
      submissionId: nextId,
    }
  }

  if (!email || !EMAIL_REGEX.test(email)) {
    return {
      status: "error",
      message: "Please enter a valid email address.",
      submissionId: nextId,
    }
  }

  const host = process.env.SMTP_HOST || "smtp.hostinger.com"
  const port = Number(process.env.SMTP_PORT || "465")
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS

  if (!user || !pass) {
    console.error("Contact action error: Missing SMTP_USER or SMTP_PASS environment variables.")
    return {
      status: "error",
      message: "Email service is not configured yet. Please reach out directly by phone or email.",
      submissionId: nextId,
    }
  }

  const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465
  const from = process.env.SMTP_FROM || `"GlintFox Website" <${user}>`
  const recipients = (process.env.CONTACT_TO_EMAIL || "")
    .split(",")
    .map((addr) => addr.trim())
    .filter(Boolean)
  const to = recipients.length > 0 ? recipients : [user]

  const safeSubject = `[GLINTFOX Inquiry] ${interest} - ${brand || name}`.replace(/[\r\n]+/g, " ")
  const submittedAt = new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Karachi",
  }).format(new Date())

  const textBody = [
    `GLINTFOX — NEW WEBSITE INQUIRY`,
    `Received: ${submittedAt} (PKT)`,
    `========================================`,
    ``,
    `Name:             ${name}`,
    `Email:            ${email}`,
    `Brand / Website:  ${brand || "Not provided"}`,
    `Primary Interest: ${interest}`,
    ``,
    `Message:`,
    `----------------------------------------`,
    message || "No message provided.",
    `----------------------------------------`,
    ``,
    `Reply directly to this email to respond to ${name}.`,
  ].join("\n")

  const replySubject = encodeURIComponent(`Re: ${safeSubject}`)
  const safeName = escapeHtml(name)
  const safeEmail = escapeHtml(email)
  const safeBrand = escapeHtml(brand || "Not provided")
  const safeInterest = escapeHtml(interest)
  const safeMessage = escapeHtml(message || "No message provided.")
  const preheader = escapeHtml(
    `New inquiry from ${name}${brand ? ` (${brand})` : ""} — ${interest}`
  )

  const htmlBody = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(safeSubject)}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#f6f7f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1f2937;-webkit-font-smoothing:antialiased;">
    <!-- Hidden inbox preview text -->
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">
      ${preheader}
    </div>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f6f7f9;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background-color:#ffffff;border:1px solid #e5e7eb;border-radius:10px;overflow:hidden;">
            <!-- Header -->
            <tr>
              <td style="padding:24px 32px;border-bottom:1px solid #e5e7eb;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td align="left" valign="middle">
                      <span style="display:inline-block;font-size:17px;font-weight:700;letter-spacing:0.12em;color:#111827;text-transform:uppercase;">
                        GLINTFOX
                      </span>
                    </td>
                    <td align="right" valign="middle">
                      <span style="font-size:12px;color:#6b7280;">
                        ${escapeHtml(submittedAt)} PKT
                      </span>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Lead Summary -->
            <tr>
              <td style="padding:28px 32px 8px 32px;">
                <p style="margin:0 0 6px 0;font-size:12px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:#6b7280;">
                  New Website Inquiry
                </p>
                <h1 style="margin:0;font-size:20px;line-height:1.35;font-weight:600;color:#111827;">
                  ${safeName}${brand ? ` <span style="font-weight:400;color:#6b7280;">&middot;</span> ${safeBrand}` : ""}
                </h1>
              </td>
            </tr>

            <!-- Lead Details Table -->
            <tr>
              <td style="padding:20px 32px 0 32px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;">
                  <tr>
                    <td style="padding:12px 16px;background-color:#f9fafb;border-bottom:1px solid #e5e7eb;width:36%;font-size:12px;font-weight:600;color:#6b7280;">
                      Name
                    </td>
                    <td style="padding:12px 16px;border-bottom:1px solid #e5e7eb;font-size:14px;color:#111827;">
                      ${safeName}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 16px;background-color:#f9fafb;border-bottom:1px solid #e5e7eb;font-size:12px;font-weight:600;color:#6b7280;">
                      Work Email
                    </td>
                    <td style="padding:12px 16px;border-bottom:1px solid #e5e7eb;font-size:14px;">
                      <a href="mailto:${safeEmail}" style="color:#111827;text-decoration:underline;">${safeEmail}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 16px;background-color:#f9fafb;border-bottom:1px solid #e5e7eb;font-size:12px;font-weight:600;color:#6b7280;">
                      Brand / Website
                    </td>
                    <td style="padding:12px 16px;border-bottom:1px solid #e5e7eb;font-size:14px;color:${brand ? "#111827" : "#9ca3af"};">
                      ${safeBrand}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 16px;background-color:#f9fafb;font-size:12px;font-weight:600;color:#6b7280;">
                      Primary Interest
                    </td>
                    <td style="padding:12px 16px;font-size:14px;color:#111827;">
                      ${safeInterest}
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Message Section -->
            <tr>
              <td style="padding:22px 32px 0 32px;">
                <p style="margin:0 0 8px 0;font-size:12px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;color:#6b7280;">
                  Message
                </p>
                <div style="padding:16px 18px;background-color:#f9fafb;border:1px solid #e5e7eb;border-left:3px solid #111827;border-radius:6px;font-size:14px;line-height:1.65;color:#374151;white-space:pre-wrap;">${safeMessage}</div>
              </td>
            </tr>

            <!-- Reply Action -->
            <tr>
              <td style="padding:26px 32px 28px 32px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td align="center" style="border-radius:6px;background-color:#111827;">
                      <a href="mailto:${safeEmail}?subject=${replySubject}" style="display:inline-block;padding:11px 22px;font-size:13px;font-weight:600;color:#ffffff;text-decoration:none;">
                        Reply to ${safeName}
                      </a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding:16px 32px;background-color:#f9fafb;border-top:1px solid #e5e7eb;">
                <p style="margin:0;font-size:12px;line-height:1.5;color:#6b7280;">
                  Sent via the GlintFox website contact form. Replying directly will email ${safeEmail}.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: {
        user,
        pass,
      },
    })

    await transporter.sendMail({
      from,
      to,
      replyTo: email,
      subject: safeSubject,
      text: textBody,
      html: htmlBody,
    })

    return {
      status: "success",
      message: homeContent.sections.contactForm.form.submittedNote,
      submissionId: nextId,
    }
  } catch (error) {
    console.error("Contact action failed to send email:", error)
    return {
      status: "error",
      message: "Failed to send your inquiry. Please try again in a moment.",
      submissionId: nextId,
    }
  }
}
