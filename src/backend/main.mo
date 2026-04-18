// main.mo
// Composition root for HITL PVT LTD backend canister.
// Owns all state, seeds initial data via init(), and wires domain mixins.
// NO business logic lives here — only state management and mixin composition.

import List         "mo:core/List";
import Map          "mo:core/Map";
import Principal    "mo:core/Principal";

import CourseTypes  "types/courses";
import StudentTypes "types/students";
import ContentTypes "types/content";

import CoursesApi  "mixins/courses-api";
import StudentsApi "mixins/students-api";
import ContentApi  "mixins/content-api";

// The actor captures the deployer's principal as the admin during initialization.
shared ({ caller = deployer }) actor class Backend() {

  // ── Admin principal (set once at deploy time) ──────────────────────────────
  // The canister deployer is the permanent admin. All admin-only functions
  // check `caller == adminPrincipal` before executing.
  let adminPrincipal : Principal = deployer;

  // ── Auto-increment counters ────────────────────────────────────────────────
  // Each domain counter provides monotonically increasing ids.
  let courseCounter  = { var next : Nat = 1 };
  let enrollCounter  = { var next : Nat = 1 };
  let paymentCounter = { var next : Nat = 1 };
  let bookingCounter = { var next : Nat = 1 };
  let messageCounter = { var next : Nat = 1 };

  // Tracks the total number of courses so admin stats are O(1).
  let courseCount = { var total : Nat = 0 };

  // ── Domain state ───────────────────────────────────────────────────────────

  // Courses domain
  let courses     = List.empty<CourseTypes.Course>();
  let enrollments = List.empty<CourseTypes.Enrollment>();
  let payments    = List.empty<CourseTypes.Payment>();

  // Students domain
  let profiles    = Map.empty<Principal, StudentTypes.StudentProfile>();

  // Content domain
  let projects         = List.empty<ContentTypes.Project>();
  let internships      = List.empty<ContentTypes.Internship>();
  let workshopBookings = List.empty<ContentTypes.WorkshopBooking>();
  let contactMessages  = List.empty<ContentTypes.ContactMessage>();
  let newsletters      = Map.empty<Text, ContentTypes.NewsletterSubscription>();

  // ── Seed data ──────────────────────────────────────────────────────────────
  // Data is seeded once when the actor is first instantiated.
  // On upgrade the state is preserved automatically (enhanced orthogonal persistence).

  // 5 pre-seeded courses
  do {
    let seedCourses : [CourseTypes.Course] = [
      { id = 1; title = "Full Stack Java";     description = "End-to-end Java web development covering Spring Boot, REST APIs, and React frontend.";     duration = "90 days"; fee = 15000; category = "Programming"; isActive = true },
      { id = 2; title = "Full Stack Python";   description = "Python full-stack development with Django/Flask backend and React or Vue frontend.";        duration = "90 days"; fee = 12000; category = "Programming"; isActive = true },
      { id = 3; title = "Data Analyst";        description = "Data analysis, visualization, and reporting using Python, Pandas, Matplotlib, and SQL.";    duration = "60 days"; fee = 10000; category = "Data Science"; isActive = true },
      { id = 4; title = "Power BI";            description = "Business intelligence dashboards and reports using Microsoft Power BI Desktop and Service."; duration = "45 days"; fee = 8000;  category = "Data Science"; isActive = true },
      { id = 5; title = "Digital Marketing";   description = "SEO, SEM, social media strategy, email marketing, and Google Analytics.";                   duration = "45 days"; fee = 7000;  category = "Marketing";    isActive = true },
    ];
    for (c in seedCourses.values()) { courses.add(c) };
    courseCounter.next  := 6;     // next id starts after seeded courses
    courseCount.total   := 5;
  };

  // 8 pre-seeded projects (4 CSE/IT + 4 ECE)
  do {
    let seedProjects : [ContentTypes.Project] = [
      // CSE / IT
      { id = 1; title = "Real-Time Chat App";          description = "A live messaging platform supporting rooms, private chats, and file sharing.";                     technologies = ["React", "Node.js", "WebSockets", "MongoDB"];   category = #CSE; level = #major; isRealTime = true  },
      { id = 2; title = "E-Commerce Platform";         description = "Full-featured online store with product catalogue, cart, orders, and Razorpay checkout.";           technologies = ["React", "Express.js", "MySQL", "Razorpay"];    category = #IT;  level = #major; isRealTime = false },
      { id = 3; title = "Hospital Management System";  description = "Appointment scheduling, patient records, billing, and doctor dashboard.";                           technologies = ["Java", "Spring Boot", "MySQL", "Thymeleaf"];   category = #CSE; level = #major; isRealTime = false },
      { id = 4; title = "AI-Powered Resume Builder";   description = "Generates professional resumes from user input using GPT-based suggestions.";                       technologies = ["Python", "Flask", "OpenAI API", "React"];     category = #IT;  level = #mini;  isRealTime = false },
      // ECE
      { id = 5; title = "IoT Smart Home";              description = "Remote monitoring and control of home appliances via a web dashboard and MQTT.";                    technologies = ["Arduino", "MQTT", "Node.js", "React"];        category = #ECE; level = #major; isRealTime = true  },
      { id = 6; title = "Automated Traffic Control";   description = "Microcontroller-based adaptive traffic signal system with IR sensor inputs.";                       technologies = ["Arduino", "C++", "IR Sensors", "LCD"];        category = #ECE; level = #major; isRealTime = true  },
      { id = 7; title = "Voice-Controlled Robot";      description = "Bluetooth-controlled robot that receives voice commands via an Android app.";                       technologies = ["Arduino", "Bluetooth HC-05", "Android"];      category = #ECE; level = #mini;  isRealTime = true  },
      { id = 8; title = "Wireless Health Monitor";     description = "Wearable device that streams heart rate and SpO2 data to a cloud dashboard.";                       technologies = ["ESP32", "MAX30100", "Firebase", "React"];     category = #ECE; level = #major; isRealTime = true  },
    ];
    for (p in seedProjects.values()) { projects.add(p) };
  };

  // 4 pre-seeded internships
  do {
    let seedInternships : [ContentTypes.Internship] = [
      { id = 1; domain = "Web Development";    duration = "3 months"; certification = true; description = "Hands-on internship building real-world web applications with modern stacks."; isActive = true },
      { id = 2; domain = "Data Analyst";       duration = "2 months"; certification = true; description = "Practical training in data cleaning, EDA, and dashboard creation using Python and SQL."; isActive = true },
      { id = 3; domain = "AI/ML";              duration = "3 months"; certification = true; description = "Machine learning model development, training, and deployment using Python and TensorFlow."; isActive = true },
      { id = 4; domain = "Digital Marketing";  duration = "2 months"; certification = true; description = "Live campaigns, SEO audits, and social media strategy execution under mentorship."; isActive = true },
    ];
    for (i in seedInternships.values()) { internships.add(i) };
  };

  // ── Mixin composition ──────────────────────────────────────────────────────
  // Each mixin receives only the state slices it needs.

  // Courses, enrollments, and payments API
  include CoursesApi(
    courses,
    enrollments,
    payments,
    courseCounter,
    enrollCounter,
    paymentCounter,
    adminPrincipal,
  );

  // Student profiles and admin statistics API
  include StudentsApi(
    profiles,
    enrollments,
    payments,
    courseCount,
    adminPrincipal,
  );

  // Projects, internships, workshops, contact, newsletter API
  include ContentApi(
    projects,
    internships,
    workshopBookings,
    contactMessages,
    newsletters,
    bookingCounter,
    messageCounter,
    adminPrincipal,
  );
};
