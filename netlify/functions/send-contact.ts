import type { Handler, HandlerEvent, HandlerContext } from "@netlify/functions"

interface ContactFormData {
  firstName: string
  lastName: string
  email: string
  phone?: string
  subject: string
  service?: string
  budget?: string
  message: string
  consent: boolean
}

const RESEND_API_KEY = process.env.RESEND_API_KEY
const CONTACT_EMAIL_TO = process.env.CONTACT_EMAIL_TO
const CONTACT_EMAIL_FROM = process.env.CONTACT_EMAIL_FROM

const SUBJECT_LABELS: Record<string, string> = {
  devis: "Demande de devis",
  "site-web": "Création de site web",
  developpement: "Développement web",
  design: "Design graphique",
  seo: "Référencement SEO",
  maintenance: "Maintenance / Support",
  autre: "Autre",
}

const SERVICE_LABELS: Record<string, string> = {
  "site-vitrine": "Site vitrine",
  ecommerce: "E-commerce",
  application: "Application web",
  refonte: "Refonte de site existant",
  "design-branding": "Identité visuelle / Branding",
  "seo-audit": "Audit / Stratégie SEO",
  maintenance: "Maintenance / Support",
  conseil: "Conseil / Accompagnement",
}

const BUDGET_LABELS: Record<string, string> = {
  "<5k": "Moins de 5 000 €",
  "5k-15k": "5 000 € - 15 000 €",
  "15k-30k": "15 000 € - 30 000 €",
  "30k-50k": "30 000 € - 50 000 €",
  ">50k": "Plus de 50 000 €",
}

function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

function sanitizeInput(input: string): string {
  return input
    .replace(/[<>]/g, "")
    .replace(/javascript:/gi, "")
    .replace(/on\w+=/gi, "")
    .trim()
}

interface EmailContent {
  text: string
  html: string
}

function buildEmailContent(data: ContactFormData): EmailContent {
  const subjectLabel = SUBJECT_LABELS[data.subject] || data.subject
  const serviceLabel = data.service
    ? SERVICE_LABELS[data.service] || data.service
    : "Non précisé"
  const budgetLabel = data.budget
    ? BUDGET_LABELS[data.budget] || data.budget
    : "Non précisé"

  const text = `
Nouveau message de contact - Edith Digital Services

=== INFORMATIONS PERSONNELLES ===
Prénom : ${data.firstName}
Nom : ${data.lastName}
Email : ${data.email}
Téléphone : ${data.phone || "Non renseigné"}

=== DÉTAILS DE LA DEMANDE ===
Objet : ${subjectLabel}
Type de prestation : ${serviceLabel}
Budget estimatif : ${budgetLabel}

=== MESSAGE ===
${data.message}

=== CONSENTEMENT ===
Consentement au traitement des données : ${data.consent ? "Oui" : "Non"}

---
Envoyé depuis le formulaire de contact du site edithdigital.com
Date : ${new Date().toLocaleString("fr-FR")}
  `.trim()

  const html = `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1f2937; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%); padding: 30px; border-radius: 12px 12px 0 0; text-align: center;">
    <h1 style="color: white; margin: 0; font-size: 24px;">Nouveau message de contact</h1>
    <p style="color: #bfdbfe; margin: 8px 0 0; font-size: 14px;">Edith Digital Services</p>
  </div>
  <div style="background: #f9fafb; padding: 30px; border-radius: 0 0 12px 12px; border: 1px solid #e5e7eb; border-top: none;">
    <div style="background: white; padding: 24px; border-radius: 8px; border: 1px solid #e5e7eb; margin-bottom: 24px;">
      <h2 style="color: #1e40af; margin: 0 0 16px; font-size: 18px; border-bottom: 2px solid #1e40af; padding-bottom: 8px;">Informations personnelles</h2>
      <table style="width: 100%; border-collapse: collapse;">
        <tr><td style="padding: 8px 0; font-weight: 600; color: #374151; width: 120px;">Prénom :</td><td style="padding: 8px 0; color: #1f2937;">${sanitizeInput(data.firstName)}</td></tr>
        <tr><td style="padding: 8px 0; font-weight: 600; color: #374151;">Nom :</td><td style="padding: 8px 0; color: #1f2937;">${sanitizeInput(data.lastName)}</td></tr>
        <tr><td style="padding: 8px 0; font-weight: 600; color: #374151;">Email :</td><td style="padding: 8px 0; color: #1f2937;"><a href="mailto:${data.email}" style="color: #1e40af; text-decoration: none;">${sanitizeInput(data.email)}</a></td></tr>
        <tr><td style="padding: 8px 0; font-weight: 600; color: #374151;">Téléphone :</td><td style="padding: 8px 0; color: #1f2937;">${
          data.phone ? sanitizeInput(data.phone) : "Non renseigné"
        }</td></tr>
      </table>
    </div>
    <div style="background: white; padding: 24px; border-radius: 8px; border: 1px solid #e5e7eb; margin-bottom: 24px;">
      <h2 style="color: #1e40af; margin: 0 0 16px; font-size: 18px; border-bottom: 2px solid #1e40af; padding-bottom: 8px;">Détails de la demande</h2>
      <table style="width: 100%; border-collapse: collapse;">
        <tr><td style="padding: 8px 0; font-weight: 600; color: #374151; width: 150px;">Objet :</td><td style="padding: 8px 0; color: #1f2937;">${subjectLabel}</td></tr>
        <tr><td style="padding: 8px 0; font-weight: 600; color: #374151;">Type de prestation :</td><td style="padding: 8px 0; color: #1f2937;">${serviceLabel}</td></tr>
        <tr><td style="padding: 8px 0; font-weight: 600; color: #374151;">Budget estimatif :</td><td style="padding: 8px 0; color: #1f2937;">${budgetLabel}</td></tr>
      </table>
    </div>
    <div style="background: white; padding: 24px; border-radius: 8px; border: 1px solid #e5e7eb; margin-bottom: 24px;">
      <h2 style="color: #1e40af; margin: 0 0 16px; font-size: 18px; border-bottom: 2px solid #1e40af; padding-bottom: 8px;">Message</h2>
      <div style="white-space: pre-wrap; color: #1f2937; background: #f9fafb; padding: 16px; border-radius: 6px; border: 1px solid #e5e7eb;">${sanitizeInput(data.message)}</div>
    </div>
    <div style="background: #eff6ff; padding: 16px; border-radius: 8px; border: 1px solid #bfdbfe;">
      <p style="margin: 0; color: #1e40af; font-size: 14px;"><strong>Consentement RGPD :</strong> ${
        data.consent ? "Donné" : "Non donné"
      }</p>
    </div>
    <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 24px 0;">
    <p style="color: #6b7280; font-size: 12px; margin: 0; text-align: center;">
      Envoyé depuis le formulaire de contact du site <strong>edithdigital.com</strong><br>
      Date : ${new Date().toLocaleString("fr-FR")}<br>
      IP : [non collectée pour respecter la vie privée]
    </p>
  </div>
</body>
</html>
  `.trim()

  return { text, html }
}

interface SendEmailResult {
  success: boolean
  error?: string
}

async function sendEmailViaResend(
  to: string,
  from: string,
  subject: string,
  text: string,
  html: string,
): Promise<SendEmailResult> {
  if (!RESEND_API_KEY) {
    return { success: false, error: "RESEND_API_KEY non configurée" }
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: from,
        subject,
        text,
        html,
      }),
    })

    const result = await response.json()

    if (!response.ok) {
      console.error("Resend API error:", result)
      return {
        success: false,
        error: result.message || "Erreur lors de l'envoi via Resend",
      }
    }

    return { success: true }
  } catch (error) {
    console.error("Network error sending email:", error)
    return { success: false, error: "Erreur réseau lors de l'envoi" }
  }
}

const handler: Handler = async (
  event: HandlerEvent,
  _context: HandlerContext,
) => {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ message: "Méthode non autorisée" }),
    }
  }

  if (!RESEND_API_KEY || !CONTACT_EMAIL_TO || !CONTACT_EMAIL_FROM) {
    console.error("Missing required environment variables")
    return {
      statusCode: 500,
      body: JSON.stringify({
        message:
          "Configuration serveur incomplète. Contactez l'administrateur.",
      }),
    }
  }

  try {
    const data: ContactFormData = JSON.parse(event.body || "{}")

    if (
      !data.firstName ||
      !data.lastName ||
      !data.email ||
      !data.subject ||
      !data.message ||
      !data.consent
    ) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "Champs obligatoires manquants" }),
      }
    }

    if (!validateEmail(data.email)) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "Format d'email invalide" }),
      }
    }

    const sanitizedData: ContactFormData = {
      firstName: sanitizeInput(data.firstName),
      lastName: sanitizeInput(data.lastName),
      email: data.email.toLowerCase(),
      phone: data.phone ? sanitizeInput(data.phone) : undefined,
      subject: data.subject,
      service: data.service,
      budget: data.budget,
      message: sanitizeInput(data.message),
      consent: data.consent,
    }

    const subjectLabel =
      SUBJECT_LABELS[sanitizedData.subject] || sanitizedData.subject
    const emailSubject = `[Edith Digital] ${subjectLabel} - ${sanitizedData.firstName} ${sanitizedData.lastName}`

    const { text, html } = buildEmailContent(sanitizedData)

    const result = await sendEmailViaResend(
      CONTACT_EMAIL_TO,
      CONTACT_EMAIL_FROM,
      emailSubject,
      text,
      html,
    )

    if (!result.success) {
      console.error("Failed to send email:", result.error)
      return {
        statusCode: 500,
        body: JSON.stringify({
          message:
            "Erreur lors de l'envoi de l'email. Veuillez réessayer plus tard.",
        }),
      }
    }

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        message: "Message envoyé avec succès",
      }),
    }
  } catch (error) {
    console.error("Contact form error:", error)
    return {
      statusCode: 500,
      body: JSON.stringify({
        message: "Erreur serveur. Veuillez réessayer plus tard.",
      }),
    }
  }
}

export { handler }
