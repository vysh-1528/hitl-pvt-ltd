// ─── Projects Page ────────────────────────────────────────────────────────────
// Displays B.Tech mini & major projects with filter tabs, stats bar,
// project card grid with modal, WhatsApp CTA, and empty/loading states.

import { Badge } from "@/components/shared/Badge";
import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import { Container } from "@/components/shared/Container";
import { useGetProjects } from "@/hooks/useQueries";
import { cn } from "@/lib/utils";
import {
  BookOpen,
  Cpu,
  Filter,
  FolderOpen,
  MessageCircle,
  MonitorSmartphone,
  RotateCcw,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";

// ─── Extended Project type (isRealTime not in base type) ──────────────────────
interface ExtendedProject {
  id: string;
  title: string;
  description: string;
  domain: string;
  technology: string[];
  type: "Mini" | "Major";
  price: number;
  isRealTime?: boolean;
}

// ─── Pre-seeded projects (fallback when backend is loading/empty) ─────────────
const SEED_PROJECTS: ExtendedProject[] = [
  {
    id: "p1",
    title: "Smart Attendance System using Face Recognition",
    description:
      "Automates college attendance using real-time face detection with OpenCV and Python. Integrates with MySQL to store and display attendance records on a web dashboard.",
    domain: "CSE/IT",
    technology: ["Python", "OpenCV", "Flask", "MySQL", "React"],
    type: "Major",
    price: 4999,
    isRealTime: true,
  },
  {
    id: "p2",
    title: "Online Examination Portal",
    description:
      "Full-stack exam system with timed tests, auto-grading, question bank management, and a student/admin dashboard. Supports MCQ and descriptive questions.",
    domain: "CSE/IT",
    technology: ["Node.js", "React", "MySQL", "JWT", "Tailwind CSS"],
    type: "Major",
    price: 3999,
    isRealTime: false,
  },
  {
    id: "p3",
    title: "IoT-Based Smart Home Automation",
    description:
      "Controls home appliances remotely via a mobile app using ESP8266/NodeMCU and MQTT protocol. Real-time sensor data visualized on a live dashboard.",
    domain: "ECE",
    technology: ["Arduino", "MQTT", "ESP8266", "React Native", "Node.js"],
    type: "Major",
    price: 5499,
    isRealTime: true,
  },
  {
    id: "p4",
    title: "Student Result Management System",
    description:
      "A web-based result portal for colleges that allows admins to upload marks and students to view their semester-wise results with graphical progress charts.",
    domain: "CSE/IT",
    technology: ["PHP", "MySQL", "Bootstrap", "Chart.js"],
    type: "Mini",
    price: 1499,
    isRealTime: false,
  },
  {
    id: "p5",
    title: "Real-Time Chat Application",
    description:
      "Multi-user chat application with rooms, private messaging, online status indicators, and message delivery receipts. Built on WebSocket architecture.",
    domain: "CSE/IT",
    technology: ["Socket.io", "Express.js", "React", "MongoDB"],
    type: "Mini",
    price: 1999,
    isRealTime: true,
  },
  {
    id: "p6",
    title: "ECG Signal Processing & Heart Rate Monitor",
    description:
      "Captures and processes ECG signals using an AD8232 sensor with Arduino. Displays live waveforms and alerts for irregular heartbeat patterns.",
    domain: "ECE",
    technology: ["Arduino", "Python", "Matplotlib", "Serial Communication"],
    type: "Major",
    price: 3499,
    isRealTime: true,
  },
  {
    id: "p7",
    title: "Library Management System",
    description:
      "Complete library solution covering book cataloging, member registration, issue/return tracking, fine calculation, and report generation with MySQL backend.",
    domain: "CSE/IT",
    technology: ["Java", "Swing", "MySQL", "JDBC"],
    type: "Mini",
    price: 1299,
    isRealTime: false,
  },
  {
    id: "p8",
    title: "Automatic Irrigation System using Soil Moisture Sensor",
    description:
      "Monitors soil moisture levels and automatically controls water pumps via relays. Sends SMS alerts when water levels go critical using GSM module.",
    domain: "ECE",
    technology: ["Arduino", "GSM Module", "Soil Sensor", "C++"],
    type: "Mini",
    price: 2499,
    isRealTime: false,
  },
];

// ─── Filter types ─────────────────────────────────────────────────────────────
type FilterLevel = "All" | "Mini" | "Major";
type FilterDomain = "All" | "CSE/IT" | "ECE";

// ─────────────────────────────────────────────────────────────────────────────
// Skeleton Card
// ─────────────────────────────────────────────────────────────────────────────
function ProjectCardSkeleton() {
  return (
    <div className="bg-card border border-border rounded-xl p-6 space-y-4 animate-pulse">
      <div className="flex items-start justify-between gap-2">
        <div className="h-5 bg-muted rounded-full w-24" />
        <div className="h-5 bg-muted rounded-full w-16" />
      </div>
      <div className="h-5 bg-muted rounded w-3/4" />
      <div className="space-y-2">
        <div className="h-3 bg-muted rounded w-full" />
        <div className="h-3 bg-muted rounded w-5/6" />
        <div className="h-3 bg-muted rounded w-2/3" />
      </div>
      <div className="flex flex-wrap gap-2">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-6 bg-muted rounded-full w-16" />
        ))}
      </div>
      <div className="pt-3 border-t border-border">
        <div className="h-8 bg-muted rounded-lg w-full" />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Stats Bar
// ─────────────────────────────────────────────────────────────────────────────
interface StatsBarProps {
  total: number;
  cseCount: number;
  eceCount: number;
  realTimeCount: number;
}

function StatsBar({ total, cseCount, eceCount, realTimeCount }: StatsBarProps) {
  const stats = [
    { icon: FolderOpen, label: "Total Projects", value: total },
    { icon: MonitorSmartphone, label: "CSE / IT", value: cseCount },
    { icon: Cpu, label: "ECE Branch", value: eceCount },
    { icon: Zap, label: "Real-Time", value: realTimeCount, green: true },
  ];
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
      {stats.map(({ icon: Icon, label, value, green }, i) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.07 }}
          className="bg-card border border-border rounded-xl p-4 flex items-center gap-3"
          data-ocid="projects.stats_panel"
        >
          <div
            className={cn(
              "rounded-lg p-2.5",
              green ? "bg-emerald-50" : "bg-primary/8",
            )}
          >
            <Icon
              size={20}
              className={green ? "text-emerald-600" : "text-primary"}
            />
          </div>
          <div className="min-w-0">
            <p
              className={cn(
                "text-2xl font-bold font-display",
                green ? "text-emerald-600" : "text-primary",
              )}
            >
              {value}
            </p>
            <p className="text-xs text-muted-foreground truncate">{label}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Filter Tab Button
// ─────────────────────────────────────────────────────────────────────────────
interface FilterTabProps {
  label: string;
  active: boolean;
  onClick: () => void;
  ocid: string;
}

function FilterTab({ label, active, onClick, ocid }: FilterTabProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-ocid={ocid}
      className={cn(
        "px-4 py-2 rounded-lg text-sm font-medium transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 whitespace-nowrap",
        active
          ? "gradient-primary text-white shadow-sm"
          : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/40",
      )}
    >
      {label}
    </button>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Project Detail Modal
// ─────────────────────────────────────────────────────────────────────────────
interface ProjectModalProps {
  project: ExtendedProject;
  onClose: () => void;
}

function ProjectModal({ project, onClose }: ProjectModalProps) {
  const waMessage = encodeURIComponent(
    `Hi HITL PVT LTD! I'm interested in the project: "${project.title}". Please share details on timeline, documentation, and pricing. Thank you!`,
  );
  const waLink = `https://wa.me/919553650061?text=${waMessage}`;

  return (
    <dialog
      open
      className="fixed inset-0 z-50 flex items-center justify-center p-4 w-full h-full border-0 bg-transparent max-w-none max-h-none"
      style={{
        background: "rgba(15,23,42,0.6)",
        backdropFilter: "blur(4px)",
      }}
      onClick={onClose}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
      aria-labelledby="modal-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 20 }}
        transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
        className="bg-card border border-border rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        data-ocid="project.dialog"
      >
        {/* Modal Header — gradient */}
        <div className="gradient-hero p-6 relative">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 text-white rounded-lg p-1.5 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Close modal"
            data-ocid="project.close_button"
          >
            <X size={18} />
          </button>

          {/* Badges */}
          <div className="flex items-center gap-2 mb-4 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white/25 text-white">
              {project.type === "Major" ? (
                <BookOpen size={11} />
              ) : (
                <FolderOpen size={11} />
              )}
              {project.type} Project
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white/20 text-white/90">
              {project.domain === "ECE" ? (
                <Cpu size={11} />
              ) : (
                <MonitorSmartphone size={11} />
              )}
              {project.domain}
            </span>
            {project.isRealTime && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-400/30 text-emerald-100 border border-emerald-300/30">
                <Zap size={11} className="fill-current" />
                Real-Time
              </span>
            )}
          </div>

          <h2
            id="modal-title"
            className="text-xl font-bold font-display text-white leading-snug"
          >
            {project.title}
          </h2>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">
              Project Description
            </h4>
            <p className="text-foreground text-sm leading-relaxed">
              {project.description}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
              Technologies Used
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technology.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* WhatsApp CTA */}
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 w-full bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white font-semibold px-5 py-3.5 rounded-xl transition-smooth hover:-translate-y-0.5 hover:shadow-lg"
            data-ocid="project.confirm_button"
          >
            <MessageCircle size={18} />
            Request This Project
          </a>

          <p className="text-center text-xs text-muted-foreground">
            Opens WhatsApp with a pre-filled enquiry message.
          </p>
        </div>
      </motion.div>
    </dialog>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Project Card
// ─────────────────────────────────────────────────────────────────────────────
interface ProjectCardProps {
  project: ExtendedProject;
  index: number;
  onSelect: (p: ExtendedProject) => void;
}

function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.32,
        delay: index * 0.065,
        ease: [0.4, 0, 0.2, 1],
      }}
      data-ocid={`project.item.${index + 1}`}
    >
      <Card
        hoverable
        className="h-full flex flex-col relative overflow-hidden group"
        onClick={() => onSelect(project)}
      >
        {/* Real-Time accent strip at top of card */}
        {project.isRealTime && (
          <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-emerald-400 to-teal-500" />
        )}

        {/* Badge row */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex flex-wrap gap-1.5">
            <Badge variant={project.type === "Major" ? "primary" : "outline"}>
              {project.type === "Major" ? (
                <BookOpen size={10} />
              ) : (
                <FolderOpen size={10} />
              )}
              {project.type}
            </Badge>
            <Badge variant="default">
              {project.domain === "ECE" ? (
                <Cpu size={10} />
              ) : (
                <MonitorSmartphone size={10} />
              )}
              {project.domain}
            </Badge>
          </div>
          {project.isRealTime && (
            <span className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Zap size={10} className="fill-current" />
              Real-Time
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="font-semibold font-display text-foreground leading-snug mb-2 group-hover:text-primary transition-smooth line-clamp-2">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 flex-1 mb-4">
          {project.description}
        </p>

        {/* Tech chips */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.technology.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground"
            >
              {tech}
            </span>
          ))}
          {project.technology.length > 4 && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground">
              +{project.technology.length - 4}
            </span>
          )}
        </div>

        {/* Footer */}
        <div className="mt-auto pt-4 border-t border-border flex items-center justify-between gap-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(project);
            }}
            data-ocid={`project.open_modal_button.${index + 1}`}
          >
            View Details
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main Page Component
// ─────────────────────────────────────────────────────────────────────────────
export default function Projects() {
  const { data: backendProjects, isLoading } = useGetProjects();

  const [activeLevel, setActiveLevel] = useState<FilterLevel>("All");
  const [activeDomain, setActiveDomain] = useState<FilterDomain>("All");
  const [selectedProject, setSelectedProject] =
    useState<ExtendedProject | null>(null);

  // Use backend data when available, otherwise fall back to seed data
  const projects: ExtendedProject[] = useMemo(() => {
    if (backendProjects && (backendProjects as ExtendedProject[]).length > 0)
      return backendProjects as ExtendedProject[];
    return SEED_PROJECTS;
  }, [backendProjects]);

  // Derived counts for stats bar
  const totalCount = projects.length;
  const cseCount = projects.filter((p) => p.domain === "CSE/IT").length;
  const eceCount = projects.filter((p) => p.domain === "ECE").length;
  const realTimeCount = projects.filter((p) => p.isRealTime).length;

  // Apply active filters
  const filtered = useMemo(
    () =>
      projects.filter((p) => {
        const levelOk = activeLevel === "All" || p.type === activeLevel;
        const domainOk = activeDomain === "All" || p.domain === activeDomain;
        return levelOk && domainOk;
      }),
    [projects, activeLevel, activeDomain],
  );

  const hasActiveFilters = activeLevel !== "All" || activeDomain !== "All";

  function resetFilters() {
    setActiveLevel("All");
    setActiveDomain("All");
  }

  return (
    <>
      {/* ── Hero Banner ──────────────────────────────────────────────────────── */}
      <section className="gradient-hero py-16 md:py-20 relative overflow-hidden">
        {/* decorative orbs */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div className="absolute -top-20 right-0 w-80 h-80 rounded-full bg-white/10 translate-x-1/3" />
          <div className="absolute -bottom-20 left-0 w-64 h-64 rounded-full bg-white/10 -translate-x-1/3" />
        </div>

        <Container>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-center"
            data-ocid="projects.page"
          >
            <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-4 py-1.5 text-white text-sm font-medium mb-5">
              <Sparkles size={14} />
              Approved by Anna University &amp; JNTU
            </div>
            <h1 className="text-4xl md:text-5xl font-bold font-display text-white mb-4 leading-tight">
              B.Tech Projects
            </h1>
            <p className="text-white/85 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Real-time mini &amp; major projects for{" "}
              <span className="font-semibold text-white">CSE/IT</span> and{" "}
              <span className="font-semibold text-white">ECE</span> branches —
              with source code, PPT, documentation &amp; expert support.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* ── Main Content ─────────────────────────────────────────────────────── */}
      <section className="py-12 bg-background">
        <Container>
          {/* Stats bar — only show once data is ready */}
          {!isLoading && (
            <StatsBar
              total={totalCount}
              cseCount={cseCount}
              eceCount={eceCount}
              realTimeCount={realTimeCount}
            />
          )}

          {/* Filter Toolbar */}
          <div className="bg-card border border-border rounded-xl p-4 mb-8">
            <div className="flex flex-col sm:flex-row gap-5">
              {/* Level filter */}
              <div className="flex-1">
                <p className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1.5">
                  <Filter size={12} />
                  Project Type
                </p>
                <div
                  className="flex flex-wrap gap-2"
                  data-ocid="projects.filter.tab"
                >
                  {(["All", "Mini", "Major"] as FilterLevel[]).map((lvl) => (
                    <FilterTab
                      key={lvl}
                      label={lvl === "All" ? "All Types" : `${lvl} Projects`}
                      active={activeLevel === lvl}
                      onClick={() => setActiveLevel(lvl)}
                      ocid={`projects.type_${lvl.toLowerCase()}.tab`}
                    />
                  ))}
                </div>
              </div>

              {/* Domain filter */}
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1.5">
                  <Cpu size={12} />
                  Branch
                </p>
                <div className="flex flex-wrap gap-2">
                  {(["All", "CSE/IT", "ECE"] as FilterDomain[]).map((dom) => (
                    <FilterTab
                      key={dom}
                      label={dom === "All" ? "All Branches" : dom}
                      active={activeDomain === dom}
                      onClick={() => setActiveDomain(dom)}
                      ocid={`projects.domain_${dom.toLowerCase().replace("/", "_")}.tab`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Active filter count chip */}
          {hasActiveFilters && !isLoading && (
            <div className="flex items-center gap-3 mb-6">
              <p className="text-sm text-muted-foreground">
                Showing{" "}
                <span className="font-semibold text-foreground">
                  {filtered.length}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-foreground">
                  {totalCount}
                </span>{" "}
                projects
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs text-primary hover:text-accent transition-smooth font-medium"
                data-ocid="projects.clear_filters.button"
              >
                <RotateCcw size={11} />
                Clear filters
              </button>
            </div>
          )}

          {/* ── Loading State ── */}
          {isLoading && (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              data-ocid="projects.loading_state"
            >
              {["sk-a", "sk-b", "sk-c", "sk-d", "sk-e", "sk-f"].map((id) => (
                <ProjectCardSkeleton key={id} />
              ))}
            </div>
          )}

          {/* ── Empty State ── */}
          {!isLoading && filtered.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20"
              data-ocid="projects.empty_state"
            >
              <div className="mx-auto w-20 h-20 bg-muted rounded-2xl flex items-center justify-center mb-5">
                <FolderOpen size={36} className="text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold font-display text-foreground mb-2">
                No projects found
              </h3>
              <p className="text-muted-foreground text-sm mb-6 max-w-xs mx-auto">
                No projects match your current filters. Try adjusting the type
                or branch.
              </p>
              <Button
                variant="outline"
                size="md"
                onClick={resetFilters}
                data-ocid="projects.reset_filter.button"
              >
                <RotateCcw size={15} />
                Reset Filters
              </Button>
            </motion.div>
          )}

          {/* ── Projects Grid ── */}
          {!isLoading && filtered.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((project, i) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={i}
                  onSelect={setSelectedProject}
                />
              ))}
            </div>
          )}

          {/* ── WhatsApp CTA Banner ── */}
          {!isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-14 gradient-hero rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left"
            >
              <div>
                <h3 className="text-2xl font-bold font-display text-white mb-2">
                  Can't find your project idea?
                </h3>
                <p className="text-white/80 text-sm max-w-md">
                  We build custom B.Tech projects tailored to your requirements.
                  Describe your idea and we'll bring it to life.
                </p>
              </div>
              <a
                href={`https://wa.me/919553650061?text=${encodeURIComponent("Hi HITL PVT LTD! I need a custom B.Tech project. Please guide me through the options.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2.5 bg-white text-primary font-bold px-7 py-3.5 rounded-xl shadow-md hover:-translate-y-0.5 hover:shadow-lg transition-smooth"
                data-ocid="projects.whatsapp_cta.button"
              >
                <MessageCircle size={20} className="text-emerald-600" />
                Chat on WhatsApp
              </a>
            </motion.div>
          )}
        </Container>
      </section>

      {/* ── Project Detail Modal ── */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
