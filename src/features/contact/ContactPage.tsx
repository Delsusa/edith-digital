import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { SEO } from "../../features/seo/SEO"
import { Breadcrumbs } from "../../shared/ui/Navigation"
import { Input, Textarea, Select, Checkbox } from "../../shared/ui/Input"
import { Button, LinkButton } from "../../shared/ui/Button"
import { Card, CardContent, CardHeader, CardTitle } from "../../shared/ui/Card"
import { Modal } from "../../shared/ui/Modal"
import { contact, common } from "../../content/copy"
import { cn } from "../../shared/utils"
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react"

const contactSchema = z.object({
  firstName: z.string().min(2, "Le prénom doit contenir au moins 2 caractères"),
  lastName: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  email: z.string().email("Format d'email invalide"),
  phone: z.string().optional(),
  subject: z.string().min(1, "Veuillez sélectionner un sujet"),
  service: z.string().optional(),
  budget: z.string().optional(),
  message: z
    .string()
    .min(10, "Le message doit contenir au moins 10 caractères"),
  consent: z
    .boolean()
    .refine(
      (val) => val === true,
      "Vous devez accepter le traitement de vos données",
    ),
  honeypot: z.string().optional(),
})

type ContactFormData = z.infer<typeof contactSchema>

interface SubmitResult {
  success: boolean
  message?: string
}

async function submitContactForm(data: ContactFormData): Promise<SubmitResult> {
  const { honeypot, ...formData } = data
  if (honeypot) throw new Error("Spam détecté")

  const response = await fetch("/.netlify/functions/send-contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  })

  const result = await response.json()
  if (!response.ok) throw new Error(result.message || "Erreur lors de l'envoi")
  return result
}

export function ContactPage() {
  const [submitStatus, setSubmitStatus] =
    useState<"idle" | "submitting" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { consent: false, honeypot: "" },
  })

  const onSubmit = async (data: ContactFormData) => {
    setSubmitStatus("submitting")
    setErrorMessage("")

    try {
      await submitContactForm(data)
      setSubmitStatus("success")
      reset()
    } catch (error) {
      setSubmitStatus("error")
      setErrorMessage(
        error instanceof Error ? error.message : "Une erreur est survenue",
      )
    }
  }

  return (
    <>
      <SEO title={contact.title} description={contact.description} />

      <nav className="container py-4" aria-label="Fil d'Ariane">
        <Breadcrumbs items={[{ label: contact.title }]} />
      </nav>

      <section
        className="section bg-gray-50"
        aria-labelledby="contact-hero-heading"
      >
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1
              id="contact-hero-heading"
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              {contact.title}
            </h1>
            <p className="text-xl text-gray-600">{contact.description}</p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="contact-form-heading">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-10 lg:gap-16">
            <div className="lg:col-span-1">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>Informations de contact</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {contact.info.map((item, index) => (
                      <a
                        key={index}
                        href={item.href}
                        className="flex items-start gap-4 text-gray-600 hover:text-primary transition-colors"
                      >
                        <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                          {item.icon === "Mail" && <Mail className="h-5 w-5" />}
                          {item.icon === "Phone" && (
                            <Phone className="h-5 w-5" />
                          )}
                          {item.icon === "MapPin" && (
                            <MapPin className="h-5 w-5" />
                          )}
                          {item.icon === "Clock" && (
                            <Clock className="h-5 w-5" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {item.label}
                          </p>
                          <p className="text-sm">{item.value}</p>
                        </div>
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>{contact.form.submitLabel}</CardTitle>
                </CardHeader>
                <CardContent>
                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-5"
                    noValidate
                  >
                    <div className="grid sm:grid-cols-2 gap-5">
                      <Input
                        label={contact.form.firstNameLabel}
                        placeholder={contact.form.firstNamePlaceholder}
                        error={errors.firstName?.message}
                        {...register("firstName")}
                        required
                      />
                      <Input
                        label={contact.form.lastNameLabel}
                        placeholder={contact.form.lastNamePlaceholder}
                        error={errors.lastName?.message}
                        {...register("lastName")}
                        required
                      />
                    </div>

                    <Input
                      label={contact.form.emailLabel}
                      placeholder={contact.form.emailPlaceholder}
                      type="email"
                      error={errors.email?.message}
                      {...register("email")}
                      required
                    />

                    <Input
                      label={contact.form.phoneLabel}
                      placeholder={contact.form.phonePlaceholder}
                      type="tel"
                      error={errors.phone?.message}
                      {...register("phone")}
                    />

                    <Select
                      label={contact.form.subjectLabel}
                      placeholder={contact.form.subjectPlaceholder}
                      options={contact.form.subjectOptions}
                      error={errors.subject?.message}
                      {...register("subject")}
                      required
                    />

                    <div className="grid sm:grid-cols-2 gap-5">
                      <Select
                        label={contact.form.serviceLabel}
                        placeholder={contact.form.servicePlaceholder}
                        options={contact.form.serviceOptions}
                        {...register("service")}
                      />
                      <Select
                        label={contact.form.budgetLabel}
                        placeholder={contact.form.budgetPlaceholder}
                        options={contact.form.budgetOptions}
                        {...register("budget")}
                      />
                    </div>

                    <Textarea
                      label={contact.form.messageLabel}
                      placeholder={contact.form.messagePlaceholder}
                      error={errors.message?.message}
                      {...register("message")}
                      required
                      rows={5}
                    />

                    <Checkbox
                      label={contact.form.consentLabel}
                      error={errors.consent?.message}
                      {...register("consent")}
                    />
                    <p className="text-xs text-gray-500">
                      {contact.form.consentHint}
                    </p>

                    <input
                      type="hidden"
                      {...register("honeypot")}
                      tabIndex={-1}
                      autoComplete="off"
                    />

                    <div className="pt-4">
                      <Button
                        type="submit"
                        size="lg"
                        className="w-full sm:w-auto"
                        loading={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin mr-2" />
                            {contact.form.submittingLabel}
                          </>
                        ) : (
                          contact.form.submitLabel
                        )}
                      </Button>
                    </div>
                  </form>

                  {submitStatus === "success" && (
                    <div
                      className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg"
                      role="alert"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <h3 className="font-semibold text-green-800">
                            {contact.form.successTitle}
                          </h3>
                          <p className="text-green-700 mt-1">
                            {contact.form.successMessage}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {submitStatus === "error" && (
                    <div
                      className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg"
                      role="alert"
                    >
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <h3 className="font-semibold text-red-800">
                            {contact.form.errorTitle}
                          </h3>
                          <p className="text-red-700 mt-1">
                            {errorMessage || contact.form.errorMessage}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section bg-primary text-white text-center"
        aria-labelledby="cta-heading"
      >
        <div className="container">
          <h2 id="cta-heading" className="text-3xl md:text-4xl font-bold mb-4">
            Préférez-vous un appel direct ?
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Appelez-nous directement au <strong>+33 6 78 58 13 06</strong>{" "}
            (appel non surtaxé)
          </p>
          <LinkButton
            variant="secondary"
            size="lg"
            className="border-white text-white hover:bg-white/10"
            href="tel:+33678581306"
          >
            Nous appeler maintenant
          </LinkButton>
        </div>
      </section>
    </>
  )
}
