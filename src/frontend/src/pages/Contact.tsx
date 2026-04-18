// ─── Contact Page ─────────────────────────────────────────────────────────────
// Full contact page with blue gradient banner, two-column layout, contact form
// wired to the backend via useSubmitContactMessage, embedded map, and social links.

import { Button } from "@/components/shared/Button";
import { Card, CardTitle } from "@/components/shared/Card";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitContactMessage } from "@/hooks/useQueries";
import {
  CheckCircle,
  Clock,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Youtube,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// ─── Contact info data ────────────────────────────────────────────────────────

const CONTACT_INFO = [
  {
    icon: Phone,
    label: "Phone",
    value: "+91 9553650061",
    href: "tel:9553650061",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@hitlpvtltd.com",
    href: "mailto:info@hitlpvtltd.com",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "BN Reddy, Hyderabad, Ranga Reddy, Telangana",
    href: undefined,
  },
  {
    icon: Clock,
    label: "Working Hours",
    value: "Mon–Sat: 9:00 AM – 6:00 PM",
    href: undefined,
  },
];

// ─── Social media links ───────────────────────────────────────────────────────

const SOCIAL_LINKS = [
  {
    id: "linkedin",
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com/company/hitlpvtltd",
    color: "hover:text-[#0077B5]",
  },
  {
    id: "instagram",
    icon: Instagram,
    label: "Instagram",
    href: "https://instagram.com/hitlpvtltd",
    color: "hover:text-[#E1306C]",
  },
  {
    id: "youtube",
    icon: Youtube,
    label: "YouTube",
    href: "https://youtube.com/@hitlpvtltd",
    color: "hover:text-[#FF0000]",
  },
];

// ─── Form state type ──────────────────────────────────────────────────────────

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const EMPTY_FORM: FormState = { name: "", email: "", subject: "", message: "" };

// ─── Quick contact options for WhatsApp pre-filled messages ──────────────────

const WHATSAPP_OPTIONS = [
  {
    label: "Course Enquiry",
    msg: "Hi HITL! I want to know more about your courses.",
  },
  { label: "Project Help", msg: "Hi HITL! I need help with a B.Tech project." },
  {
    label: "Internship Info",
    msg: "Hi HITL! I'm interested in internship opportunities.",
  },
  {
    label: "Workshop Booking",
    msg: "Hi HITL! I'd like to book a workshop for my college.",
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitted, setSubmitted] = useState(false);

  const submitMutation = useSubmitContactMessage();

  // ── Field validation ────────────────────────────────────────────────────────
  const validate = (): boolean => {
    const newErrors: Partial<FormState> = {};
    if (!form.name.trim()) newErrors.name = "Name is required.";
    if (!form.email.trim()) newErrors.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Please enter a valid email.";
    if (!form.subject.trim()) newErrors.subject = "Subject is required.";
    if (!form.message.trim()) newErrors.message = "Message is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ── Form submit ─────────────────────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await submitMutation.mutateAsync({
        name: form.name,
        email: form.email,
        subject: form.subject,
        message: form.message,
      });
      setSubmitted(true);
      setForm(EMPTY_FORM);
      setErrors({});
    } catch {
      toast.error(
        "Something went wrong. Please try again or call us directly.",
      );
    }
  };

  return (
    <div>
      {/* ── Blue gradient page banner ────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden py-20"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.36 0.24 265) 0%, oklch(0.52 0.22 275) 50%, oklch(0.62 0.19 285) 100%)",
        }}
        data-ocid="contact.page"
      >
        {/* Decorative circles */}
        <div
          className="absolute -top-20 -right-20 w-72 h-72 rounded-full opacity-10"
          style={{ background: "oklch(0.9 0.02 265)" }}
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-12 -left-12 w-48 h-48 rounded-full opacity-10"
          style={{ background: "oklch(0.9 0.02 265)" }}
          aria-hidden="true"
        />

        <Container>
          <div className="relative z-10 max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-white/15 rounded-2xl mb-5">
              <Mail className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold font-display text-white mb-4 leading-tight">
              Contact Us
            </h1>
            <p className="text-white/80 text-lg md:text-xl">
              Get in touch with our team — we're here to help with courses,
              projects, internships, and workshops.
            </p>
          </div>
        </Container>
      </section>

      {/* ── Two-column: Contact info + Form ─────────────────────────────────── */}
      <section className="py-16 bg-background" data-ocid="contact.section">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
            {/* ── Left column: contact info + WhatsApp ──────────────────────── */}
            <div className="lg:col-span-1 space-y-4">
              <SectionTitle
                eyebrow="Our Details"
                title="Reach Us"
                align="left"
                className="mb-6"
              />

              {/* Contact info cards */}
              {CONTACT_INFO.map(({ icon: Icon, label, value, href }) => (
                <Card
                  key={label}
                  padding="md"
                  className="flex items-start gap-4 hover-lift"
                >
                  <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="text-sm font-semibold text-foreground hover:text-primary transition-smooth"
                        data-ocid={`contact.${label.toLowerCase()}.link`}
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-foreground leading-snug">
                        {value}
                      </p>
                    )}
                  </div>
                </Card>
              ))}

              {/* WhatsApp quick contact card */}
              <div
                className="rounded-xl p-5 border-0 text-white"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.52 0.24 145) 0%, oklch(0.44 0.22 155) 100%)",
                }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl" aria-hidden="true">
                    💬
                  </span>
                  <p className="font-bold text-base">Chat on WhatsApp</p>
                </div>
                <p className="text-white/80 text-sm mb-4">
                  Get instant replies — pick a topic to start:
                </p>

                {/* Pre-filled message quick options */}
                <div className="flex flex-col gap-2">
                  {WHATSAPP_OPTIONS.map((opt) => (
                    <a
                      key={opt.label}
                      href={`https://wa.me/919553650061?text=${encodeURIComponent(opt.msg)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block bg-white/15 hover:bg-white/25 text-white text-sm font-medium px-3 py-2 rounded-lg transition-smooth text-center"
                      data-ocid={`contact.whatsapp.${opt.label.toLowerCase().replace(/\s+/g, "_")}`}
                    >
                      {opt.label}
                    </a>
                  ))}
                </div>

                {/* Generic open chat */}
                <a
                  href="https://wa.me/919553650061"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 flex items-center justify-center gap-2 bg-white text-green-700 font-bold px-4 py-2.5 rounded-xl hover:bg-white/90 transition-smooth text-sm w-full"
                  data-ocid="contact.whatsapp_button"
                >
                  💬 Open WhatsApp Chat
                </a>
              </div>

              {/* Social media row */}
              <div className="pt-2">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
                  Follow Us
                </p>
                <div className="flex items-center gap-3">
                  {SOCIAL_LINKS.map(
                    ({ id, icon: Icon, label, href, color }) => (
                      <a
                        key={id}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className={`w-10 h-10 rounded-xl border border-border flex items-center justify-center text-muted-foreground transition-smooth hover:border-primary hover:shadow-sm ${color}`}
                        data-ocid={`contact.social.${id}`}
                      >
                        <Icon className="w-5 h-5" />
                      </a>
                    ),
                  )}
                </div>
              </div>
            </div>

            {/* ── Right column: contact form ─────────────────────────────────── */}
            <div className="lg:col-span-2">
              <Card padding="lg">
                <CardTitle className="mb-6">Send Us a Message</CardTitle>

                {/* Success state */}
                {submitted ? (
                  <div
                    className="flex flex-col items-center justify-center py-12 text-center"
                    data-ocid="contact.success_state"
                  >
                    <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-4">
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold font-display text-foreground mb-2">
                      Message Sent!
                    </h3>
                    <p className="text-muted-foreground mb-6 max-w-sm">
                      Thank you for reaching out. We'll get back to you within
                      24 hours on business days.
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSubmitted(false)}
                      data-ocid="contact.send_another_button"
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="grid grid-cols-1 md:grid-cols-2 gap-5"
                    data-ocid="contact.form"
                  >
                    {/* Name */}
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="contact-name">Full Name *</Label>
                      <Input
                        id="contact-name"
                        placeholder="Ravi Kumar"
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        onBlur={() => {
                          if (!form.name.trim())
                            setErrors((p) => ({
                              ...p,
                              name: "Name is required.",
                            }));
                          else setErrors((p) => ({ ...p, name: undefined }));
                        }}
                        aria-invalid={!!errors.name}
                        data-ocid="contact.name.input"
                      />
                      {errors.name && (
                        <p
                          className="text-xs text-destructive"
                          data-ocid="contact.name.field_error"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="contact-email">Email Address *</Label>
                      <Input
                        id="contact-email"
                        type="email"
                        placeholder="ravi@example.com"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        onBlur={() => {
                          if (!form.email.trim())
                            setErrors((p) => ({
                              ...p,
                              email: "Email is required.",
                            }));
                          else if (
                            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
                          )
                            setErrors((p) => ({
                              ...p,
                              email: "Please enter a valid email.",
                            }));
                          else setErrors((p) => ({ ...p, email: undefined }));
                        }}
                        aria-invalid={!!errors.email}
                        data-ocid="contact.email.input"
                      />
                      {errors.email && (
                        <p
                          className="text-xs text-destructive"
                          data-ocid="contact.email.field_error"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Subject — full width on md */}
                    <div className="md:col-span-2 flex flex-col gap-1.5">
                      <Label htmlFor="contact-subject">Subject *</Label>
                      <Input
                        id="contact-subject"
                        placeholder="e.g. Course Enquiry, Workshop Booking…"
                        value={form.subject}
                        onChange={(e) =>
                          setForm({ ...form, subject: e.target.value })
                        }
                        onBlur={() => {
                          if (!form.subject.trim())
                            setErrors((p) => ({
                              ...p,
                              subject: "Subject is required.",
                            }));
                          else setErrors((p) => ({ ...p, subject: undefined }));
                        }}
                        aria-invalid={!!errors.subject}
                        data-ocid="contact.subject.input"
                      />
                      {errors.subject && (
                        <p
                          className="text-xs text-destructive"
                          data-ocid="contact.subject.field_error"
                        >
                          {errors.subject}
                        </p>
                      )}
                    </div>

                    {/* Message */}
                    <div className="md:col-span-2 flex flex-col gap-1.5">
                      <Label htmlFor="contact-message">Message *</Label>
                      <Textarea
                        id="contact-message"
                        rows={5}
                        placeholder="Tell us how we can help you — include your college name, course interest, or any specific questions…"
                        value={form.message}
                        onChange={(e) =>
                          setForm({ ...form, message: e.target.value })
                        }
                        onBlur={() => {
                          if (!form.message.trim())
                            setErrors((p) => ({
                              ...p,
                              message: "Message is required.",
                            }));
                          else setErrors((p) => ({ ...p, message: undefined }));
                        }}
                        aria-invalid={!!errors.message}
                        data-ocid="contact.message.textarea"
                      />
                      {errors.message && (
                        <p
                          className="text-xs text-destructive"
                          data-ocid="contact.message.field_error"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {/* Submit */}
                    <div className="md:col-span-2 flex flex-col sm:flex-row items-start sm:items-center gap-3">
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        className="gap-2 min-w-[180px]"
                        disabled={submitMutation.isPending}
                        data-ocid="contact.submit_button"
                      >
                        {submitMutation.isPending ? (
                          <span className="flex items-center gap-2">
                            <span
                              className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"
                              data-ocid="contact.loading_state"
                            />
                            Sending…
                          </span>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            Send Message
                          </>
                        )}
                      </Button>
                      <p className="text-xs text-muted-foreground">
                        We respond within 24 hours on business days.
                      </p>
                    </div>

                    {/* Mutation error feedback */}
                    {submitMutation.isError && (
                      <div
                        className="md:col-span-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm"
                        data-ocid="contact.error_state"
                      >
                        Unable to send message. Please try again or reach us at{" "}
                        <a
                          href="tel:9553650061"
                          className="underline font-medium"
                        >
                          9553650061
                        </a>
                        .
                      </div>
                    )}
                  </form>
                )}
              </Card>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Embedded Google Map ──────────────────────────────────────────────── */}
      <section className="py-16 section-alt" data-ocid="contact.map.section">
        <Container>
          <div className="text-center mb-10">
            <SectionTitle
              eyebrow="Our Location"
              title="Find Us in Hyderabad"
              description="We're located in BN Reddy Nagar, Hyderabad — come visit us during working hours."
              align="center"
            />
          </div>

          <div className="rounded-2xl overflow-hidden border border-border shadow-md">
            <iframe
              title="HITL PVT LTD Location — BN Reddy, Hyderabad"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30451.29!2d78.5480!3d17.3230!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcba5b5b5b5b5b5%3A0x0!2sBN+Reddy+Nagar%2C+Hyderabad%2C+Telangana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="400"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              data-ocid="contact.map"
            />
          </div>

          <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 px-1">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
              <span>
                BN Reddy Nagar, Hyderabad, Ranga Reddy, Telangana — 500070
              </span>
            </div>
            <a
              href="https://maps.google.com/?q=BN+Reddy+Nagar,+Hyderabad,+Telangana"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-primary hover:underline transition-smooth flex-shrink-0"
              data-ocid="contact.map.directions_link"
            >
              Get Directions →
            </a>
          </div>
        </Container>
      </section>
    </div>
  );
}
