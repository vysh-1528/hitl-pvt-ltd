import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, C as Container, l as Mail, P as Phone, M as MapPin, B as Button, u as ue } from "./index-el7liPCn.js";
import { C as Card, a as CardTitle } from "./Card-ChpAyH2U.js";
import { S as SectionTitle } from "./SectionTitle-D8I--ntQ.js";
import { I as Input } from "./input-OgrC2rty.js";
import { L as Label, T as Textarea } from "./textarea-Bdyj5Y1n.js";
import { d as useSubmitContactMessage } from "./useQueries-GWtg9w1F.js";
import { C as Clock } from "./clock-DApQKy8x.js";
import { C as CircleCheckBig } from "./circle-check-big-CCw_M12A.js";
import "./backend-BlxH5ZMr.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["rect", { width: "20", height: "20", x: "2", y: "2", rx: "5", ry: "5", key: "2e1cvw" }],
  ["path", { d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z", key: "9exkf1" }],
  ["line", { x1: "17.5", x2: "17.51", y1: "6.5", y2: "6.5", key: "r4j83e" }]
];
const Instagram = createLucideIcon("instagram", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
      key: "c2jq9f"
    }
  ],
  ["rect", { width: "4", height: "12", x: "2", y: "9", key: "mk3on5" }],
  ["circle", { cx: "4", cy: "4", r: "2", key: "bt5ra8" }]
];
const Linkedin = createLucideIcon("linkedin", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
];
const Send = createLucideIcon("send", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",
      key: "1q2vi4"
    }
  ],
  ["path", { d: "m10 15 5-3-5-3z", key: "1jp15x" }]
];
const Youtube = createLucideIcon("youtube", __iconNode);
const CONTACT_INFO = [
  {
    icon: Phone,
    label: "Phone",
    value: "+91 9553650061",
    href: "tel:9553650061"
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@hitlpvtltd.com",
    href: "mailto:info@hitlpvtltd.com"
  },
  {
    icon: MapPin,
    label: "Address",
    value: "BN Reddy, Hyderabad, Ranga Reddy, Telangana",
    href: void 0
  },
  {
    icon: Clock,
    label: "Working Hours",
    value: "Mon–Sat: 9:00 AM – 6:00 PM",
    href: void 0
  }
];
const SOCIAL_LINKS = [
  {
    id: "linkedin",
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com/company/hitlpvtltd",
    color: "hover:text-[#0077B5]"
  },
  {
    id: "instagram",
    icon: Instagram,
    label: "Instagram",
    href: "https://instagram.com/hitlpvtltd",
    color: "hover:text-[#E1306C]"
  },
  {
    id: "youtube",
    icon: Youtube,
    label: "YouTube",
    href: "https://youtube.com/@hitlpvtltd",
    color: "hover:text-[#FF0000]"
  }
];
const EMPTY_FORM = { name: "", email: "", subject: "", message: "" };
const WHATSAPP_OPTIONS = [
  {
    label: "Course Enquiry",
    msg: "Hi HITL! I want to know more about your courses."
  },
  { label: "Project Help", msg: "Hi HITL! I need help with a B.Tech project." },
  {
    label: "Internship Info",
    msg: "Hi HITL! I'm interested in internship opportunities."
  },
  {
    label: "Workshop Booking",
    msg: "Hi HITL! I'd like to book a workshop for my college."
  }
];
function Contact() {
  const [form, setForm] = reactExports.useState(EMPTY_FORM);
  const [errors, setErrors] = reactExports.useState({});
  const [submitted, setSubmitted] = reactExports.useState(false);
  const submitMutation = useSubmitContactMessage();
  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required.";
    if (!form.email.trim()) newErrors.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Please enter a valid email.";
    if (!form.subject.trim()) newErrors.subject = "Subject is required.";
    if (!form.message.trim()) newErrors.message = "Message is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      await submitMutation.mutateAsync({
        name: form.name,
        email: form.email,
        subject: form.subject,
        message: form.message
      });
      setSubmitted(true);
      setForm(EMPTY_FORM);
      setErrors({});
    } catch {
      ue.error(
        "Something went wrong. Please try again or call us directly."
      );
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative overflow-hidden py-20",
        style: {
          background: "linear-gradient(135deg, oklch(0.36 0.24 265) 0%, oklch(0.52 0.22 275) 50%, oklch(0.62 0.19 285) 100%)"
        },
        "data-ocid": "contact.page",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute -top-20 -right-20 w-72 h-72 rounded-full opacity-10",
              style: { background: "oklch(0.9 0.02 265)" },
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute -bottom-12 -left-12 w-48 h-48 rounded-full opacity-10",
              style: { background: "oklch(0.9 0.02 265)" },
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Container, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-2xl mx-auto text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center justify-center w-14 h-14 bg-white/15 rounded-2xl mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-7 h-7 text-white" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-4xl md:text-5xl font-bold font-display text-white mb-4 leading-tight", children: "Contact Us" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 text-lg md:text-xl", children: "Get in touch with our team — we're here to help with courses, projects, internships, and workshops." })
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 bg-background", "data-ocid": "contact.section", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Container, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-10 items-start", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-1 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SectionTitle,
          {
            eyebrow: "Our Details",
            title: "Reach Us",
            align: "left",
            className: "mb-6"
          }
        ),
        CONTACT_INFO.map(({ icon: Icon, label, value, href }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            padding: "md",
            className: "flex items-start gap-4 hover-lift",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 gradient-primary rounded-xl flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-white" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1", children: label }),
                href ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href,
                    className: "text-sm font-semibold text-foreground hover:text-primary transition-smooth",
                    "data-ocid": `contact.${label.toLowerCase()}.link`,
                    children: value
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground leading-snug", children: value })
              ] })
            ]
          },
          label
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-xl p-5 border-0 text-white",
            style: {
              background: "linear-gradient(135deg, oklch(0.52 0.24 145) 0%, oklch(0.44 0.22 155) 100%)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", "aria-hidden": "true", children: "💬" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-base", children: "Chat on WhatsApp" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 text-sm mb-4", children: "Get instant replies — pick a topic to start:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", children: WHATSAPP_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: `https://wa.me/919553650061?text=${encodeURIComponent(opt.msg)}`,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "block bg-white/15 hover:bg-white/25 text-white text-sm font-medium px-3 py-2 rounded-lg transition-smooth text-center",
                  "data-ocid": `contact.whatsapp.${opt.label.toLowerCase().replace(/\s+/g, "_")}`,
                  children: opt.label
                },
                opt.label
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: "https://wa.me/919553650061",
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "mt-3 flex items-center justify-center gap-2 bg-white text-green-700 font-bold px-4 py-2.5 rounded-xl hover:bg-white/90 transition-smooth text-sm w-full",
                  "data-ocid": "contact.whatsapp_button",
                  children: "💬 Open WhatsApp Chat"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3", children: "Follow Us" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-3", children: SOCIAL_LINKS.map(
            ({ id, icon: Icon, label, href, color }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href,
                target: "_blank",
                rel: "noopener noreferrer",
                "aria-label": label,
                className: `w-10 h-10 rounded-xl border border-border flex items-center justify-center text-muted-foreground transition-smooth hover:border-primary hover:shadow-sm ${color}`,
                "data-ocid": `contact.social.${id}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5" })
              },
              id
            )
          ) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { padding: "lg", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "mb-6", children: "Send Us a Message" }),
        submitted ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center justify-center py-12 text-center",
            "data-ocid": "contact.success_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-8 h-8 text-green-600" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-bold font-display text-foreground mb-2", children: "Message Sent!" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6 max-w-sm", children: "Thank you for reaching out. We'll get back to you within 24 hours on business days." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: () => setSubmitted(false),
                  "data-ocid": "contact.send_another_button",
                  children: "Send Another Message"
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "form",
          {
            onSubmit: handleSubmit,
            noValidate: true,
            className: "grid grid-cols-1 md:grid-cols-2 gap-5",
            "data-ocid": "contact.form",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "contact-name", children: "Full Name *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "contact-name",
                    placeholder: "Ravi Kumar",
                    value: form.name,
                    onChange: (e) => setForm({ ...form, name: e.target.value }),
                    onBlur: () => {
                      if (!form.name.trim())
                        setErrors((p) => ({
                          ...p,
                          name: "Name is required."
                        }));
                      else setErrors((p) => ({ ...p, name: void 0 }));
                    },
                    "aria-invalid": !!errors.name,
                    "data-ocid": "contact.name.input"
                  }
                ),
                errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs text-destructive",
                    "data-ocid": "contact.name.field_error",
                    children: errors.name
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "contact-email", children: "Email Address *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "contact-email",
                    type: "email",
                    placeholder: "ravi@example.com",
                    value: form.email,
                    onChange: (e) => setForm({ ...form, email: e.target.value }),
                    onBlur: () => {
                      if (!form.email.trim())
                        setErrors((p) => ({
                          ...p,
                          email: "Email is required."
                        }));
                      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
                        setErrors((p) => ({
                          ...p,
                          email: "Please enter a valid email."
                        }));
                      else setErrors((p) => ({ ...p, email: void 0 }));
                    },
                    "aria-invalid": !!errors.email,
                    "data-ocid": "contact.email.input"
                  }
                ),
                errors.email && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs text-destructive",
                    "data-ocid": "contact.email.field_error",
                    children: errors.email
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-2 flex flex-col gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "contact-subject", children: "Subject *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "contact-subject",
                    placeholder: "e.g. Course Enquiry, Workshop Booking…",
                    value: form.subject,
                    onChange: (e) => setForm({ ...form, subject: e.target.value }),
                    onBlur: () => {
                      if (!form.subject.trim())
                        setErrors((p) => ({
                          ...p,
                          subject: "Subject is required."
                        }));
                      else setErrors((p) => ({ ...p, subject: void 0 }));
                    },
                    "aria-invalid": !!errors.subject,
                    "data-ocid": "contact.subject.input"
                  }
                ),
                errors.subject && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs text-destructive",
                    "data-ocid": "contact.subject.field_error",
                    children: errors.subject
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-2 flex flex-col gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "contact-message", children: "Message *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    id: "contact-message",
                    rows: 5,
                    placeholder: "Tell us how we can help you — include your college name, course interest, or any specific questions…",
                    value: form.message,
                    onChange: (e) => setForm({ ...form, message: e.target.value }),
                    onBlur: () => {
                      if (!form.message.trim())
                        setErrors((p) => ({
                          ...p,
                          message: "Message is required."
                        }));
                      else setErrors((p) => ({ ...p, message: void 0 }));
                    },
                    "aria-invalid": !!errors.message,
                    "data-ocid": "contact.message.textarea"
                  }
                ),
                errors.message && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs text-destructive",
                    "data-ocid": "contact.message.field_error",
                    children: errors.message
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-2 flex flex-col sm:flex-row items-start sm:items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "submit",
                    variant: "primary",
                    size: "lg",
                    className: "gap-2 min-w-[180px]",
                    disabled: submitMutation.isPending,
                    "data-ocid": "contact.submit_button",
                    children: submitMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin",
                          "data-ocid": "contact.loading_state"
                        }
                      ),
                      "Sending…"
                    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "w-4 h-4" }),
                      "Send Message"
                    ] })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "We respond within 24 hours on business days." })
              ] }),
              submitMutation.isError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "md:col-span-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm",
                  "data-ocid": "contact.error_state",
                  children: [
                    "Unable to send message. Please try again or reach us at",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "a",
                      {
                        href: "tel:9553650061",
                        className: "underline font-medium",
                        children: "9553650061"
                      }
                    ),
                    "."
                  ]
                }
              )
            ]
          }
        )
      ] }) })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 section-alt", "data-ocid": "contact.map.section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Container, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mb-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionTitle,
        {
          eyebrow: "Our Location",
          title: "Find Us in Hyderabad",
          description: "We're located in BN Reddy Nagar, Hyderabad — come visit us during working hours.",
          align: "center"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-2xl overflow-hidden border border-border shadow-md", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "iframe",
        {
          title: "HITL PVT LTD Location — BN Reddy, Hyderabad",
          src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30451.29!2d78.5480!3d17.3230!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcba5b5b5b5b5b5%3A0x0!2sBN+Reddy+Nagar%2C+Hyderabad%2C+Telangana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
          width: "100%",
          height: "400",
          style: { border: 0, display: "block" },
          allowFullScreen: true,
          loading: "lazy",
          referrerPolicy: "no-referrer-when-downgrade",
          "data-ocid": "contact.map"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 px-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-primary flex-shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "BN Reddy Nagar, Hyderabad, Ranga Reddy, Telangana — 500070" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: "https://maps.google.com/?q=BN+Reddy+Nagar,+Hyderabad,+Telangana",
            target: "_blank",
            rel: "noopener noreferrer",
            className: "text-sm font-medium text-primary hover:underline transition-smooth flex-shrink-0",
            "data-ocid": "contact.map.directions_link",
            children: "Get Directions →"
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  Contact as default
};
