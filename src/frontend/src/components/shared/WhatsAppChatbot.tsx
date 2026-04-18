// ─── WhatsApp Chatbot Widget ───────────────────────────────────────────────────
// Fixed floating button (bottom-right). On click, opens a small option card
// with 4 pre-filled message options that launch WhatsApp chat.

import { MessageCircle, X } from "lucide-react";
import { useState } from "react";

const PHONE = "919553650061";

const OPTIONS = [
  {
    label: "📚 Courses",
    message:
      "Hi! I'm interested in learning about your Online Courses. Please share details.",
    color: "bg-blue-50 hover:bg-blue-100 border-blue-200",
    textColor: "text-blue-700",
  },
  {
    label: "🛠️ Projects",
    message:
      "Hi! I need help with a B.Tech Project (Mini/Major). Please guide me.",
    color: "bg-indigo-50 hover:bg-indigo-100 border-indigo-200",
    textColor: "text-indigo-700",
  },
  {
    label: "💼 Internships",
    message:
      "Hi! I'm looking for Internship opportunities at HITL PVT LTD. Please share details.",
    color: "bg-violet-50 hover:bg-violet-100 border-violet-200",
    textColor: "text-violet-700",
  },
  {
    label: "🎓 Workshops",
    message:
      "Hi! I'd like to know about upcoming Workshops and corporate training programs.",
    color: "bg-sky-50 hover:bg-sky-100 border-sky-200",
    textColor: "text-sky-700",
  },
];

export function WhatsAppChatbot() {
  const [open, setOpen] = useState(false);

  const handleOption = (message: string) => {
    const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setOpen(false);
  };

  return (
    <div
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3"
      data-ocid="whatsapp.chatbot"
    >
      {/* Options panel */}
      {open && (
        <div
          className="bg-card border border-border rounded-2xl shadow-elevated w-72 overflow-hidden animate-slide-up"
          data-ocid="whatsapp.dialog"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#25D366] text-white">
            <div className="flex items-center gap-2">
              {/* WhatsApp SVG icon */}
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5 fill-current"
                aria-hidden="true"
              >
                <title>WhatsApp</title>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              <span className="font-semibold text-sm">Chat with us</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="hover:opacity-70 transition-opacity"
              aria-label="Close WhatsApp chat"
              data-ocid="whatsapp.close_button"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Greeting */}
          <div className="px-4 py-3 border-b border-border bg-muted/30">
            <p className="text-sm text-muted-foreground">
              👋 Hi! How can we help you today? Choose a topic:
            </p>
          </div>

          {/* Options */}
          <div className="p-3 flex flex-col gap-2">
            {OPTIONS.map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => handleOption(opt.message)}
                className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-smooth ${opt.color} ${opt.textColor}`}
                data-ocid={`whatsapp.option.${opt.label.split(" ")[1].toLowerCase()}`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <p className="text-xs text-muted-foreground text-center pb-3 px-4">
            We typically reply within minutes.
          </p>
        </div>
      )}

      {/* Floating button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-14 h-14 rounded-full bg-[#25D366] text-white shadow-elevated flex items-center justify-center hover:scale-110 transition-smooth hover:shadow-xl animate-pulse-subtle"
        aria-label="Open WhatsApp chat"
        data-ocid="whatsapp.open_modal_button"
      >
        {open ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6" />
        )}
      </button>
    </div>
  );
}
