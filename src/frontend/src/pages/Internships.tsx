// ─── Internships Page ─────────────────────────────────────────────────────────
// Full page: hero banner, domain cards, why-choose section, process timeline,
// and application form with WhatsApp redirect.

import { Badge } from "@/components/shared/Badge";
import { Button } from "@/components/shared/Button";
import { Card, CardDescription, CardTitle } from "@/components/shared/Card";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { useGetInternships } from "@/hooks/useQueries";
import {
  Award,
  BarChart2,
  Bot,
  BrainCircuit,
  CheckCircle2,
  Clock,
  GraduationCap,
  Layers,
  Megaphone,
  Shield,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import { type FormEvent, useState } from "react";

// ─── Static domain data ───────────────────────────────────────────────────────

const DOMAINS = [
  {
    id: "web",
    icon: <Layers className="w-7 h-7" />,
    title: "Web Development",
    duration: "3 Months",
    description:
      "Build production-grade web apps using React, Node.js, Express, and MongoDB. Work on real client projects with an agile team and ship features end-to-end.",
    tech: ["React", "Node.js", "MongoDB"],
    color: "from-blue-500 to-indigo-600",
    bgAccent: "bg-blue-50 border-blue-100",
    iconBg: "bg-blue-100 text-blue-600",
  },
  {
    id: "data",
    icon: <BarChart2 className="w-7 h-7" />,
    title: "Data Analyst",
    duration: "2 Months",
    description:
      "Analyze real business datasets, build dashboards, and present actionable insights using Python, SQL, and data visualization tools like Power BI.",
    tech: ["Python", "SQL", "Power BI"],
    color: "from-emerald-500 to-teal-600",
    bgAccent: "bg-emerald-50 border-emerald-100",
    iconBg: "bg-emerald-100 text-emerald-600",
  },
  {
    id: "aiml",
    icon: <BrainCircuit className="w-7 h-7" />,
    title: "AI / ML",
    duration: "3 Months",
    description:
      "Work on cutting-edge machine learning projects — from data preprocessing and model training to evaluation and deployment using TensorFlow and scikit-learn.",
    tech: ["Python", "TensorFlow", "scikit-learn"],
    color: "from-violet-500 to-purple-600",
    bgAccent: "bg-violet-50 border-violet-100",
    iconBg: "bg-violet-100 text-violet-600",
  },
  {
    id: "marketing",
    icon: <Megaphone className="w-7 h-7" />,
    title: "Digital Marketing",
    duration: "2 Months",
    description:
      "Run live SEO campaigns, manage social media strategy, create paid ad campaigns, and track analytics for real brands with measurable KPIs.",
    tech: ["SEO", "Google Ads", "Meta Ads"],
    color: "from-orange-500 to-rose-500",
    bgAccent: "bg-orange-50 border-orange-100",
    iconBg: "bg-orange-100 text-orange-600",
  },
];

// ─── Why Choose section data ──────────────────────────────────────────────────

const WHY_CHOOSE = [
  {
    icon: <Star className="w-6 h-6" />,
    title: "Real Project Experience",
    description:
      "Work on live client projects, not toy exercises. Build a portfolio you're proud to show employers.",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Mentorship from Experts",
    description:
      "Get daily guidance from senior engineers and industry professionals who've shipped real products.",
  },
  {
    icon: <Award className="w-6 h-6" />,
    title: "Industry Certificate",
    description:
      "Receive a recognised completion certificate and letter of recommendation to boost your profile.",
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "Placement Assistance",
    description:
      "Access our hiring partner network, mock interviews, resume reviews, and LinkedIn profile optimisation.",
  },
];

// ─── Process timeline data ────────────────────────────────────────────────────

const STEPS = [
  {
    step: "01",
    title: "Apply Online",
    description:
      "Fill the application form with your details, domain of interest, and a brief message about your goals.",
  },
  {
    step: "02",
    title: "Shortlisting",
    description:
      "Our team reviews your application and shortlisted candidates are notified within 2–3 business days.",
  },
  {
    step: "03",
    title: "Induction & Onboarding",
    description:
      "Attend a virtual induction session to meet your mentor, understand the project scope, and set up your tools.",
  },
  {
    step: "04",
    title: "Complete & Get Certified",
    description:
      "Complete your internship, submit your final project, and receive your industry-recognised certificate.",
  },
];

// ─── Domain dropdown options ──────────────────────────────────────────────────

const DOMAIN_OPTIONS = [
  "Web Development",
  "Data Analyst",
  "AI / ML",
  "Digital Marketing",
];

const YEAR_OPTIONS = ["1st Year", "2nd Year", "3rd Year", "4th Year", "Alumni"];

// ─── Form field type ──────────────────────────────────────────────────────────

interface FormFields {
  name: string;
  email: string;
  phone: string;
  domain: string;
  college: string;
  year: string;
  message: string;
}

const INITIAL_FORM: FormFields = {
  name: "",
  email: "",
  phone: "",
  domain: "",
  college: "",
  year: "",
  message: "",
};

// ─── Page component ───────────────────────────────────────────────────────────

export default function Internships() {
  // Fetch backend internships (displayed when available)
  useGetInternships(); // wired to backend; result reserved for future enhancement

  const [form, setForm] = useState<FormFields>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<FormFields>>({});
  const [submitted, setSubmitted] = useState(false);

  // ─── Validation ─────────────────────────────────────────────────────────────
  function validate(): boolean {
    const newErrors: Partial<FormFields> = {};
    if (!form.name.trim()) newErrors.name = "Full name is required.";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
      newErrors.email = "Enter a valid email address.";
    if (!form.phone.match(/^[6-9]\d{9}$/))
      newErrors.phone = "Enter a valid 10-digit Indian mobile number.";
    if (!form.domain) newErrors.domain = "Please select a domain.";
    if (!form.college.trim()) newErrors.college = "College name is required.";
    if (!form.year) newErrors.year = "Please select your year of study.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  // ─── Submit handler ──────────────────────────────────────────────────────────
  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    // Build WhatsApp deep-link with pre-filled application details
    const msg = encodeURIComponent(
      `*Internship Application — HITL PVT LTD*\n\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nDomain: ${form.domain}\nCollege: ${form.college}\nYear: ${form.year}\nMessage: ${form.message || "—"}`,
    );
    window.open(`https://wa.me/919553650061?text=${msg}`, "_blank");
    setSubmitted(true);
    setForm(INITIAL_FORM);
  }

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear field error on change
    if (errors[name as keyof FormFields]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  return (
    <div>
      {/* ── Hero Banner ───────────────────────────────────────────────────────── */}
      <section
        className="gradient-hero py-20 px-4"
        data-ocid="internships.hero.section"
      >
        <Container>
          <div className="max-w-2xl mx-auto text-center text-white">
            <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
              <Bot className="w-4 h-4" />
              Applications Open — Batch 2025
            </div>
            <h1 className="text-4xl md:text-5xl font-bold font-display leading-tight mb-4">
              Internship Programs
            </h1>
            <p className="text-lg text-white/85 leading-relaxed">
              Kickstart your career with real-world experience. Work on live
              projects, learn from industry experts, and walk away with a
              recognised certificate.
            </p>
            <div className="flex flex-wrap gap-4 justify-center mt-8">
              <Button
                variant="hero-outline"
                onClick={() => {
                  document
                    .getElementById("apply-form")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                data-ocid="internships.hero.apply_button"
              >
                Apply Now
              </Button>
              <Button
                variant="hero-outline"
                onClick={() => {
                  document
                    .getElementById("domains")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                data-ocid="internships.hero.explore_button"
              >
                Explore Domains
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Domain Cards ──────────────────────────────────────────────────────── */}
      <section id="domains" className="py-16 bg-background">
        <Container>
          <SectionTitle
            eyebrow="Our Programs"
            title="Choose Your"
            titleHighlight="Domain"
            description="Four focused tracks designed to match industry demand and your career goals."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DOMAINS.map((domain, i) => (
              <Card
                hoverable
                key={domain.id}
                padding="lg"
                className="flex flex-col"
                data-ocid={`internships.domain.item.${i + 1}`}
              >
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 ${domain.iconBg}`}
                >
                  {domain.icon}
                </div>

                {/* Title + Duration */}
                <div className="flex items-start justify-between gap-2 mb-2">
                  <CardTitle className="text-base leading-snug">
                    {domain.title}
                  </CardTitle>
                </div>

                {/* Duration badge */}
                <div className="flex items-center gap-1.5 mb-3">
                  <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground font-medium">
                    {domain.duration}
                  </span>
                  <Badge variant="success" className="ml-auto text-xs">
                    Certified
                  </Badge>
                </div>

                {/* Description */}
                <CardDescription className="mb-4 flex-1">
                  {domain.description}
                </CardDescription>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {domain.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs bg-secondary text-secondary-foreground px-2 py-0.5 rounded-full border border-border"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <Button
                  variant="primary"
                  size="md"
                  className="w-full"
                  onClick={() => {
                    setForm((prev) => ({ ...prev, domain: domain.title }));
                    document
                      .getElementById("apply-form")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  data-ocid={`internships.domain.apply_button.${i + 1}`}
                >
                  Apply Now
                </Button>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Why Choose Us ─────────────────────────────────────────────────────── */}
      <section className="py-16 section-alt">
        <Container>
          <SectionTitle
            eyebrow="Our Advantage"
            title="Why Choose Our"
            titleHighlight="Internship"
            description="We go beyond certificates — we give you the skills, network, and confidence to launch your career."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE.map((item, i) => (
              <div
                key={item.title}
                className="bg-card border border-border rounded-xl p-6 flex flex-col items-start hover-lift"
                data-ocid={`internships.why.item.${i + 1}`}
              >
                <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center text-white mb-4 shadow-md">
                  {item.icon}
                </div>
                <h3 className="text-base font-semibold font-display text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Process Timeline ──────────────────────────────────────────────────── */}
      <section className="py-16 bg-background">
        <Container>
          <SectionTitle
            eyebrow="How It Works"
            title="Your Journey"
            titleHighlight="in 4 Steps"
            description="From application to certificate — a clear, structured process every step of the way."
          />
          <div className="relative">
            {/* Connector line (hidden on mobile) */}
            <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5 bg-border z-0" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              {STEPS.map((s, i) => (
                <div
                  key={s.step}
                  className="flex flex-col items-center text-center"
                  data-ocid={`internships.step.item.${i + 1}`}
                >
                  {/* Step circle */}
                  <div className="w-20 h-20 gradient-primary rounded-full flex flex-col items-center justify-center text-white shadow-lg mb-4 flex-shrink-0">
                    <span className="text-xs font-bold opacity-75">STEP</span>
                    <span className="text-2xl font-bold font-display leading-none">
                      {s.step}
                    </span>
                  </div>
                  <h4 className="font-semibold font-display text-foreground mb-2">
                    {s.title}
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {s.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ── Application Form ──────────────────────────────────────────────────── */}
      <section id="apply-form" className="py-16 section-alt">
        <Container>
          <div className="max-w-2xl mx-auto">
            <SectionTitle
              eyebrow="Get Started"
              title="Apply for an"
              titleHighlight="Internship"
              description="Fill the form below and we'll reach out via WhatsApp with next steps within 2 business days."
            />

            {/* Success Banner */}
            {submitted && (
              <div
                className="mb-8 bg-emerald-50 border border-emerald-200 rounded-xl p-5 flex items-start gap-3"
                data-ocid="internships.form.success_state"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-emerald-800">
                    Application sent!
                  </p>
                  <p className="text-sm text-emerald-700 mt-0.5">
                    Your details have been submitted via WhatsApp. Our team will
                    contact you within 2 business days.
                  </p>
                </div>
              </div>
            )}

            <Card padding="lg" className="shadow-md">
              <form
                onSubmit={handleSubmit}
                noValidate
                data-ocid="internships.application.form"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="name"
                      className="text-sm font-medium text-foreground"
                    >
                      Full Name <span className="text-destructive">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth"
                      data-ocid="internships.form.name.input"
                    />
                    {errors.name && (
                      <span
                        className="text-xs text-destructive"
                        data-ocid="internships.form.name.field_error"
                      >
                        {errors.name}
                      </span>
                    )}
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="email"
                      className="text-sm font-medium text-foreground"
                    >
                      Email Address <span className="text-destructive">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth"
                      data-ocid="internships.form.email.input"
                    />
                    {errors.email && (
                      <span
                        className="text-xs text-destructive"
                        data-ocid="internships.form.email.field_error"
                      >
                        {errors.email}
                      </span>
                    )}
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="phone"
                      className="text-sm font-medium text-foreground"
                    >
                      Phone Number <span className="text-destructive">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="10-digit mobile number"
                      maxLength={10}
                      className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth"
                      data-ocid="internships.form.phone.input"
                    />
                    {errors.phone && (
                      <span
                        className="text-xs text-destructive"
                        data-ocid="internships.form.phone.field_error"
                      >
                        {errors.phone}
                      </span>
                    )}
                  </div>

                  {/* Domain */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="domain"
                      className="text-sm font-medium text-foreground"
                    >
                      Domain <span className="text-destructive">*</span>
                    </label>
                    <select
                      id="domain"
                      name="domain"
                      value={form.domain}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth"
                      data-ocid="internships.form.domain.select"
                    >
                      <option value="">Select a domain</option>
                      {DOMAIN_OPTIONS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                    {errors.domain && (
                      <span
                        className="text-xs text-destructive"
                        data-ocid="internships.form.domain.field_error"
                      >
                        {errors.domain}
                      </span>
                    )}
                  </div>

                  {/* College Name */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="college"
                      className="text-sm font-medium text-foreground"
                    >
                      College Name <span className="text-destructive">*</span>
                    </label>
                    <input
                      id="college"
                      name="college"
                      type="text"
                      value={form.college}
                      onChange={handleChange}
                      placeholder="e.g. JNTUH College of Engineering"
                      className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth"
                      data-ocid="internships.form.college.input"
                    />
                    {errors.college && (
                      <span
                        className="text-xs text-destructive"
                        data-ocid="internships.form.college.field_error"
                      >
                        {errors.college}
                      </span>
                    )}
                  </div>

                  {/* Year of Study */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="year"
                      className="text-sm font-medium text-foreground"
                    >
                      Year of Study <span className="text-destructive">*</span>
                    </label>
                    <select
                      id="year"
                      name="year"
                      value={form.year}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth"
                      data-ocid="internships.form.year.select"
                    >
                      <option value="">Select year</option>
                      {YEAR_OPTIONS.map((y) => (
                        <option key={y} value={y}>
                          {y}
                        </option>
                      ))}
                    </select>
                    {errors.year && (
                      <span
                        className="text-xs text-destructive"
                        data-ocid="internships.form.year.field_error"
                      >
                        {errors.year}
                      </span>
                    )}
                  </div>

                  {/* Message — spans both columns */}
                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <label
                      htmlFor="message"
                      className="text-sm font-medium text-foreground"
                    >
                      Why do you want this internship?{" "}
                      <span className="text-muted-foreground">(Optional)</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your goals, skills, and why you'd be a great fit..."
                      className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-smooth resize-none"
                      data-ocid="internships.form.message.textarea"
                    />
                  </div>
                </div>

                {/* Trust note */}
                <div className="flex items-start gap-2 mt-5 p-3 bg-secondary rounded-lg border border-border">
                  <Shield className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Your details will only be used to process your internship
                    application. Clicking "Submit Application" will open
                    WhatsApp with your details pre-filled.
                  </p>
                </div>

                {/* Submit */}
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full mt-5"
                  data-ocid="internships.form.submit_button"
                >
                  <GraduationCap className="w-5 h-5" />
                  Submit Application via WhatsApp
                </Button>
              </form>
            </Card>
          </div>
        </Container>
      </section>
    </div>
  );
}
