// ─── App.tsx — Router + Provider Setup ───────────────────────────────────────
// All routes are defined here. Pages are lazy-loaded for performance.

import {
  RouterProvider,
  createRoute,
  createRouter,
  lazyRouteComponent,
} from "@tanstack/react-router";
import { Route as RootRoute } from "./routes/__root";

// ─── Routes with lazy-loaded page components ─────────────────────────────────

const HomeRoute = createRoute({
  getParentRoute: () => RootRoute,
  path: "/",
  component: lazyRouteComponent(() => import("./pages/Home")),
});

const AboutRoute = createRoute({
  getParentRoute: () => RootRoute,
  path: "/about",
  component: lazyRouteComponent(() => import("./pages/About")),
});

const CoursesRoute = createRoute({
  getParentRoute: () => RootRoute,
  path: "/courses",
  component: lazyRouteComponent(() => import("./pages/Courses")),
});

const ProjectsRoute = createRoute({
  getParentRoute: () => RootRoute,
  path: "/projects",
  component: lazyRouteComponent(() => import("./pages/Projects")),
});

const InternshipsRoute = createRoute({
  getParentRoute: () => RootRoute,
  path: "/internships",
  component: lazyRouteComponent(() => import("./pages/Internships")),
});

const WorkshopsRoute = createRoute({
  getParentRoute: () => RootRoute,
  path: "/workshops",
  component: lazyRouteComponent(() => import("./pages/Workshops")),
});

const PlacementRoute = createRoute({
  getParentRoute: () => RootRoute,
  path: "/placement",
  component: lazyRouteComponent(() => import("./pages/Placement")),
});

const ContactRoute = createRoute({
  getParentRoute: () => RootRoute,
  path: "/contact",
  component: lazyRouteComponent(() => import("./pages/Contact")),
});

const DashboardRoute = createRoute({
  getParentRoute: () => RootRoute,
  path: "/dashboard",
  component: lazyRouteComponent(() => import("./pages/Dashboard")),
});

const AdminRoute = createRoute({
  getParentRoute: () => RootRoute,
  path: "/admin",
  component: lazyRouteComponent(() => import("./pages/admin/AdminDashboard")),
});

const AdminCoursesRoute = createRoute({
  getParentRoute: () => RootRoute,
  path: "/admin/courses",
  component: lazyRouteComponent(() => import("./pages/admin/AdminCourses")),
});

const AdminStudentsRoute = createRoute({
  getParentRoute: () => RootRoute,
  path: "/admin/students",
  component: lazyRouteComponent(() => import("./pages/admin/AdminStudents")),
});

const AdminPaymentsRoute = createRoute({
  getParentRoute: () => RootRoute,
  path: "/admin/payments",
  component: lazyRouteComponent(() => import("./pages/admin/AdminPayments")),
});

const AdminWorkshopsRoute = createRoute({
  getParentRoute: () => RootRoute,
  path: "/admin/workshops",
  component: lazyRouteComponent(() => import("./pages/admin/AdminWorkshops")),
});

// ─── Route tree ───────────────────────────────────────────────────────────────

const routeTree = RootRoute.addChildren([
  HomeRoute,
  AboutRoute,
  CoursesRoute,
  ProjectsRoute,
  InternshipsRoute,
  WorkshopsRoute,
  PlacementRoute,
  ContactRoute,
  DashboardRoute,
  AdminRoute,
  AdminCoursesRoute,
  AdminStudentsRoute,
  AdminPaymentsRoute,
  AdminWorkshopsRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
