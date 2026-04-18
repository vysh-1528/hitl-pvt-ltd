// ─── Workshops Page ───────────────────────────────────────────────────────────
// Workshop Programs page for HITL PVT LTD — college booking form, workshop
// type cards, benefits, and stats.

import { Button } from "@/components/shared/Button";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useCreateWorkshopBooking } from "@/hooks/useQueries";
import {
  Award,
  BarChart2,
  BookOpen,
  Brain,
  CalendarClock,
  CheckCircle2,
  Clock,
  Globe,
  Laptop,
  Megaphone,
  TrendingUp,
  Users,
} from "lucide-react";
import { useState } from "react";

// ─── Workshop Type Cards Data ─────────────────────────────────────────────────

const WORKSHOPS = [
  {
    icon: Globe,
    title: "Web Development Bootcamp",
    description:
      "Full-stack web development from HTML/CSS to React and Node.js. Students build real-world projects and deploy them live.",
    duration: "2 Days",
    topics: [
      "HTML5 & CSS3",
      "JavaScript Fundamentals",
      "React.js Basics",
      "REST APIs & Node.js",
      "Deployment on Cloud",
    ],
    color: "from-blue-500/10 to-blue-600/5",
    iconColor: "text-blue-600",
  },
  {
    icon: BarChart2,
    title: "Data Science Hands-On",
    description:
      "Practical data analysis and visualization using Python, Pandas, and Matplotlib. Industry-relevant datasets and case studies.",
    duration: "2 Days",
    topics: [
      "Python for Data Science",
      "Pandas & NumPy",
      "Data Visualization",
      "Exploratory Analysis",
      "ML Basics",
    ],
    color: "from-emerald-500/10 to-emerald-600/5",
    iconColor: "text-emerald-600",
  },
  {
    icon: Brain,
    title: "AI/ML Workshop",
    description:
      "Understand and implement machine learning algorithms. Covers regression, classification, and neural networks with hands-on labs.",
    duration: "2 Days",
    topics: [
      "ML Fundamentals",
      "Supervised Learning",
      "Neural Networks",
      "Model Evaluation",
      "Real-world Project",
    ],
    color: "from-violet-500/10 to-violet-600/5",
    iconColor: "text-violet-600",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing Masterclass",
    description:
      "Comprehensive introduction to SEO, social media strategy, Google Ads, and analytics for modern businesses.",
    duration: "1 Day",
    topics: [
      "SEO & SEM",
      "Social Media Marketing",
      "Google Analytics",
      "Content Strategy",
      "Ad Campaign Setup",
    ],
    color: "from-orange-500/10 to-orange-600/5",
    iconColor: "text-orange-600",
  },
];

// ─── Benefits Data ────────────────────────────────────────────────────────────

const BENEFITS = [
  {
    icon: Users,
    title: "Expert Trainers",
    description:
      "Sessions led by industry professionals with 5+ years of real-world experience in their domains.",
  },
  {
    icon: Laptop,
    title: "Hands-on Learning",
    description:
      "Every workshop is project-based — students leave with working code or campaigns they built themselves.",
  },
  {
    icon: Award,
    title: "Certificate for Students",
    description:
      "Participation certificates issued to all attendees, recognized by leading IT companies for placements.",
  },
  {
    icon: CalendarClock,
    title: "Flexible Scheduling",
    description:
      "Choose from morning, afternoon, or full-day slots. We accommodate your college's academic calendar.",
  },
];

// ─── Stats Data ───────────────────────────────────────────────────────────────

const STATS = [
  { value: "50+", label: "Workshops Conducted", icon: BookOpen },
  { value: "30+", label: "Colleges Served", icon: TrendingUp },
  { value: "5000+", label: "Students Reached", icon: Users },
];

// ─── Workshop Topic Options ───────────────────────────────────────────────────

const WORKSHOP_TOPICS = [
  "Web Development Bootcamp",
  "Data Science Hands-On",
  "AI/ML Workshop",
  "Digital Marketing Masterclass",
];

const TIME_SLOTS = [
  { value: "morning", label: "Morning (9 AM – 1 PM)" },
  { value: "afternoon", label: "Afternoon (2 PM – 6 PM)" },
  { value: "fullday", label: "Full Day (9 AM – 6 PM)" },
];

// ─── Form State Types ─────────────────────────────────────────────────────────

interface FormState {
  collegeName: string;
  coordinatorName: string;
  phone: string;
  email: string;
  topic: string;
  preferredDate: string;
  timeSlot: string;
  notes: string;
}

interface FormErrors {
  collegeName?: string;
  coordinatorName?: string;
  phone?: string;
  email?: string;
  topic?: string;
  preferredDate?: string;
}

// ─── Page Component ───────────────────────────────────────────────────────────

export default function Workshops() {
  const createBooking = useCreateWorkshopBooking();

  const [form, setForm] = useState<FormState>({
    collegeName: "",
    coordinatorName: "",
    phone: "",
    email: "",
    topic: "",
    preferredDate: "",
    timeSlot: "",
    notes: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  // ─── Validate all required fields ──────────────────────────────────────────

  function validate(): boolean {
    const newErrors: FormErrors = {};

    if (!form.collegeName.trim())
      newErrors.collegeName = "College name is required.";
    if (!form.coordinatorName.trim())
      newErrors.coordinatorName = "Coordinator name is required.";
    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!/^\+?[0-9]{10,13}$/.test(form.phone.replace(/\s/g, ""))) {
      newErrors.phone = "Enter a valid 10-digit phone number.";
    }
    if (!form.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address.";
    }
    if (!form.topic) newErrors.topic = "Please select a workshop topic.";
    if (!form.preferredDate)
      newErrors.preferredDate = "Please choose a preferred date.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  // ─── Update a single field and clear its error ─────────────────────────────

  function update(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  // ─── Submit — call backend + open WhatsApp on success ──────────────────────

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    try {
      await createBooking.mutateAsync({
        collegeName: form.collegeName,
        coordinatorName: form.coordinatorName,
        phone: form.phone,
        email: form.email,
        topic: form.topic,
        preferredDate: form.preferredDate,
        timeSlot: form.timeSlot || "morning",
        notes: form.notes,
      });

      setSubmitted(true);

      // Pre-fill WhatsApp message with booking summary
      const whatsappMsg = encodeURIComponent(
        `Hello HITL PVT LTD! I'd like to book a workshop for my college.\n\n🏫 College: ${form.collegeName}\n📚 Topic: ${form.topic}\n📅 Preferred Date: ${form.preferredDate}\n👤 Coordinator: ${form.coordinatorName}\n📞 Phone: ${form.phone}\n\nPlease confirm availability. Thank you!`,
      );

      window.open(`https://wa.me/919553650061?text=${whatsappMsg}`, "_blank");
    } catch {
      // Error is surfaced via createBooking.isError below
    }
  }

  // Today's date string for <input type="date" min="">
  const today = new Date().toISOString().split("T")[0];

  return (
    <main>
      {/* ── Hero / Page Banner ──────────────────────────────────────────────── */}
      <section
        data-ocid="workshops.hero"
        className="gradient-hero py-20 md:py-28 text-white relative overflow-hidden"
      >
        {/* Soft decorative blobs */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute bottom-0 -left-16 w-72 h-72 rounded-full bg-white/5 blur-2xl" />
        </div>

        <Container className="relative">
          <div className="max-w-2xl">
            <p className="text-blue-200 text-sm font-semibold uppercase tracking-widest mb-4">
              HITL PVT LTD
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display leading-tight mb-6">
              Workshop Programs
            </h1>
            <p className="text-lg md:text-xl text-blue-100 leading-relaxed max-w-xl">
              Expert-led workshops for engineering colleges — practical,
              industry-aligned, and career-boosting for every student.
            </p>
          </div>
        </Container>
      </section>

      {/* ── Stats Strip ──────────────────────────────────────────────────────── */}
      <section
        data-ocid="workshops.stats"
        className="bg-card border-b border-border py-10 shadow-sm"
      >
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-12">
            {STATS.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left"
                >
                  <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center flex-shrink-0 shadow-md">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold font-display gradient-text">
                      {stat.value}
                    </p>
                    <p className="text-muted-foreground text-sm mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── Workshop Offerings Cards ──────────────────────────────────────────── */}
      <section data-ocid="workshops.offerings" className="py-20 bg-background">
        <Container>
          <SectionTitle
            eyebrow="What We Offer"
            title="Our Workshop"
            titleHighlight="Programs"
            description="Choose from our curated range of expert-led technical and professional workshops — each designed for real-world impact."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {WORKSHOPS.map((ws, i) => {
              const Icon = ws.icon;
              return (
                <div
                  key={ws.title}
                  data-ocid={`workshops.offerings.item.${i + 1}`}
                  className={`rounded-2xl bg-gradient-to-br ${ws.color} border border-border p-6 hover-lift group`}
                >
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-card shadow-sm flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-smooth">
                      <Icon className={`w-6 h-6 ${ws.iconColor}`} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-lg font-bold font-display text-foreground leading-tight">
                        {ws.title}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground mt-1">
                        <Clock className="w-3.5 h-3.5" />
                        {ws.duration}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                    {ws.description}
                  </p>

                  {/* Key Topics */}
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-foreground mb-2">
                      Key Topics Covered
                    </p>
                    <ul className="space-y-1.5">
                      {ws.topics.map((topic) => (
                        <li
                          key={topic}
                          className="flex items-center gap-2 text-sm text-muted-foreground"
                        >
                          <CheckCircle2
                            className={`w-4 h-4 flex-shrink-0 ${ws.iconColor}`}
                          />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── Why Book a Workshop ───────────────────────────────────────────────── */}
      <section data-ocid="workshops.benefits" className="py-20 section-alt">
        <Container>
          <SectionTitle
            eyebrow="Why Choose HITL"
            title="Why Book a"
            titleHighlight="Workshop with Us?"
            description="We don't just deliver sessions — we deliver learning experiences that students remember and use throughout their careers."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BENEFITS.map((benefit, i) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={benefit.title}
                  data-ocid={`workshops.benefits.item.${i + 1}`}
                  className="bg-card rounded-2xl border border-border p-6 text-center hover-lift"
                >
                  <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4 shadow-md">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-base font-bold font-display text-foreground mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── Booking Form ──────────────────────────────────────────────────────── */}
      <section data-ocid="workshops.booking" className="py-20 bg-background">
        <Container narrow>
          <SectionTitle
            eyebrow="Book a Workshop"
            title="Request a Workshop"
            titleHighlight="for Your College"
            description="Fill in the details below and our team will reach out within 24 hours to confirm your booking."
          />

          {/* ── Success banner ──────────────────────────────────────────────── */}
          {submitted && (
            <output
              data-ocid="workshops.booking.success_state"
              className="mb-8 rounded-xl bg-emerald-50 border border-emerald-200 p-5 flex items-start gap-3"
              aria-live="polite"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-emerald-800 font-semibold">
                  Booking request submitted successfully!
                </p>
                <p className="text-emerald-700 text-sm mt-1">
                  A WhatsApp conversation has been opened with your booking
                  details. Our team will confirm availability shortly.
                </p>
              </div>
            </output>
          )}

          {/* ── Form Card ───────────────────────────────────────────────────── */}
          <div className="bg-card border border-border rounded-2xl p-6 md:p-10 shadow-sm">
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Row 1 — College + Coordinator */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* College Name */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="ws-college"
                    className="text-sm font-medium text-foreground"
                  >
                    College Name{" "}
                    <span className="text-destructive" aria-hidden>
                      *
                    </span>
                  </Label>
                  <Input
                    id="ws-college"
                    data-ocid="workshops.booking.college_input"
                    placeholder="e.g. JNTU Hyderabad"
                    value={form.collegeName}
                    onChange={(e) => update("collegeName", e.target.value)}
                    aria-invalid={!!errors.collegeName}
                    className={
                      errors.collegeName
                        ? "border-destructive focus-visible:ring-destructive"
                        : ""
                    }
                  />
                  {errors.collegeName && (
                    <p
                      data-ocid="workshops.booking.college.field_error"
                      className="text-destructive text-xs"
                      role="alert"
                    >
                      {errors.collegeName}
                    </p>
                  )}
                </div>

                {/* Coordinator Name */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="ws-coordinator"
                    className="text-sm font-medium text-foreground"
                  >
                    Coordinator Name{" "}
                    <span className="text-destructive" aria-hidden>
                      *
                    </span>
                  </Label>
                  <Input
                    id="ws-coordinator"
                    data-ocid="workshops.booking.coordinator_input"
                    placeholder="e.g. Dr. Ravi Kumar"
                    value={form.coordinatorName}
                    onChange={(e) => update("coordinatorName", e.target.value)}
                    aria-invalid={!!errors.coordinatorName}
                    className={
                      errors.coordinatorName
                        ? "border-destructive focus-visible:ring-destructive"
                        : ""
                    }
                  />
                  {errors.coordinatorName && (
                    <p
                      data-ocid="workshops.booking.coordinator.field_error"
                      className="text-destructive text-xs"
                      role="alert"
                    >
                      {errors.coordinatorName}
                    </p>
                  )}
                </div>
              </div>

              {/* Row 2 — Phone + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Phone */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="ws-phone"
                    className="text-sm font-medium text-foreground"
                  >
                    Phone Number{" "}
                    <span className="text-destructive" aria-hidden>
                      *
                    </span>
                  </Label>
                  <Input
                    id="ws-phone"
                    type="tel"
                    data-ocid="workshops.booking.phone_input"
                    placeholder="e.g. 9876543210"
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    aria-invalid={!!errors.phone}
                    className={
                      errors.phone
                        ? "border-destructive focus-visible:ring-destructive"
                        : ""
                    }
                  />
                  {errors.phone && (
                    <p
                      data-ocid="workshops.booking.phone.field_error"
                      className="text-destructive text-xs"
                      role="alert"
                    >
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="ws-email"
                    className="text-sm font-medium text-foreground"
                  >
                    Email Address{" "}
                    <span className="text-destructive" aria-hidden>
                      *
                    </span>
                  </Label>
                  <Input
                    id="ws-email"
                    type="email"
                    data-ocid="workshops.booking.email_input"
                    placeholder="e.g. coordinator@college.edu.in"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    aria-invalid={!!errors.email}
                    className={
                      errors.email
                        ? "border-destructive focus-visible:ring-destructive"
                        : ""
                    }
                  />
                  {errors.email && (
                    <p
                      data-ocid="workshops.booking.email.field_error"
                      className="text-destructive text-xs"
                      role="alert"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Row 3 — Topic + Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Workshop Topic */}
                <div className="space-y-1.5">
                  <Label className="text-sm font-medium text-foreground">
                    Workshop Topic{" "}
                    <span className="text-destructive" aria-hidden>
                      *
                    </span>
                  </Label>
                  <Select
                    value={form.topic}
                    onValueChange={(val) => update("topic", val)}
                  >
                    <SelectTrigger
                      data-ocid="workshops.booking.topic_select"
                      className={errors.topic ? "border-destructive" : ""}
                    >
                      <SelectValue placeholder="Select a workshop" />
                    </SelectTrigger>
                    <SelectContent>
                      {WORKSHOP_TOPICS.map((t) => (
                        <SelectItem key={t} value={t}>
                          {t}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.topic && (
                    <p
                      data-ocid="workshops.booking.topic.field_error"
                      className="text-destructive text-xs"
                      role="alert"
                    >
                      {errors.topic}
                    </p>
                  )}
                </div>

                {/* Preferred Date */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="ws-date"
                    className="text-sm font-medium text-foreground"
                  >
                    Preferred Date{" "}
                    <span className="text-destructive" aria-hidden>
                      *
                    </span>
                  </Label>
                  <Input
                    id="ws-date"
                    type="date"
                    data-ocid="workshops.booking.date_input"
                    min={today}
                    value={form.preferredDate}
                    onChange={(e) => update("preferredDate", e.target.value)}
                    aria-invalid={!!errors.preferredDate}
                    className={
                      errors.preferredDate
                        ? "border-destructive focus-visible:ring-destructive"
                        : ""
                    }
                  />
                  {errors.preferredDate && (
                    <p
                      data-ocid="workshops.booking.date.field_error"
                      className="text-destructive text-xs"
                      role="alert"
                    >
                      {errors.preferredDate}
                    </p>
                  )}
                </div>
              </div>

              {/* Row 4 — Time Slot toggle */}
              <div className="space-y-2">
                <Label className="text-sm font-medium text-foreground">
                  Preferred Time Slot
                </Label>
                <div className="flex flex-wrap gap-3">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot.value}
                      type="button"
                      data-ocid={`workshops.booking.timeslot.${slot.value}`}
                      onClick={() => update("timeSlot", slot.value)}
                      className={`px-4 py-2 rounded-lg border text-sm font-medium transition-smooth focus-ring ${
                        form.timeSlot === slot.value
                          ? "gradient-primary text-white border-transparent shadow-sm"
                          : "bg-background border-border text-foreground hover:bg-muted"
                      }`}
                    >
                      {slot.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Row 5 — Notes */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="ws-notes"
                  className="text-sm font-medium text-foreground"
                >
                  Special Notes / Requirements{" "}
                  <span className="text-muted-foreground font-normal text-xs">
                    (optional)
                  </span>
                </Label>
                <Textarea
                  id="ws-notes"
                  data-ocid="workshops.booking.notes_textarea"
                  placeholder="Any specific requirements, expected student count, equipment needs, etc."
                  rows={4}
                  value={form.notes}
                  onChange={(e) => update("notes", e.target.value)}
                  className="resize-none"
                />
              </div>

              {/* Submit Row */}
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                <Button
                  type="submit"
                  variant="hero"
                  data-ocid="workshops.booking.submit_button"
                  disabled={createBooking.isPending}
                  className="w-full sm:w-auto"
                >
                  {createBooking.isPending ? (
                    <span
                      data-ocid="workshops.booking.loading_state"
                      className="flex items-center gap-2"
                    >
                      <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      Submitting…
                    </span>
                  ) : (
                    "Book Workshop Now"
                  )}
                </Button>

                {createBooking.isError && (
                  <p
                    data-ocid="workshops.booking.error_state"
                    className="text-destructive text-sm"
                    role="alert"
                  >
                    Something went wrong. Please try again or contact us on
                    WhatsApp.
                  </p>
                )}
              </div>
            </form>
          </div>

          {/* Quick WhatsApp fallback CTA */}
          <p className="text-center text-muted-foreground text-sm mt-6">
            Prefer to chat first?{" "}
            <a
              href="https://wa.me/919553650061?text=Hi%20HITL!%20I%27d%20like%20to%20know%20more%20about%20your%20workshop%20programs."
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="workshops.whatsapp_link"
              className="text-primary font-semibold hover:underline transition-smooth"
            >
              Message us on WhatsApp →
            </a>
          </p>
        </Container>
      </section>
    </main>
  );
}
