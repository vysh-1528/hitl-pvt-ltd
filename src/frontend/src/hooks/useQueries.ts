// ─── React Query Hooks ────────────────────────────────────────────────────────
// All backend calls go through the actor provided by useActor().
// useActor() requires the createActor factory from backend.ts.

import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";

// ─── Courses ─────────────────────────────────────────────────────────────────

export function useGetCourses() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["courses"],
    queryFn: async () => {
      if (!actor) return [];
      return (
        actor as unknown as { getCourses: () => Promise<unknown[]> }
      ).getCourses();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateCourse() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (course: Record<string, unknown>) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          createCourse: (c: Record<string, unknown>) => Promise<unknown>;
        }
      ).createCourse(course);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["courses"] }),
  });
}

export function useUpdateCourse() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      ...fields
    }: Record<string, unknown> & { id: string }) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          updateCourse: (
            id: string,
            fields: Record<string, unknown>,
          ) => Promise<unknown>;
        }
      ).updateCourse(id, fields);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["courses"] }),
  });
}

export function useGetCourse(id: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["course", id],
    queryFn: async () => {
      if (!actor) return null;
      return (
        actor as unknown as { getCourse: (id: string) => Promise<unknown> }
      ).getCourse(id);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

// ─── Enrollments ─────────────────────────────────────────────────────────────

export function useGetEnrollments() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["enrollments"],
    queryFn: async () => {
      if (!actor) return [];
      return (
        actor as unknown as { getEnrollments: () => Promise<unknown[]> }
      ).getEnrollments();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetStudentEnrollments() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["student-enrollments"],
    queryFn: async () => {
      if (!actor) return [];
      return (
        actor as unknown as { getStudentEnrollments: () => Promise<unknown[]> }
      ).getStudentEnrollments();
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Payments ────────────────────────────────────────────────────────────────

export function useCreatePaymentSession() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (courseId: string) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          createPaymentSession: (id: string) => Promise<unknown>;
        }
      ).createPaymentSession(courseId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["enrollments"] }),
  });
}

export function useConfirmPayment() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (orderId: string) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as { confirmPayment: (id: string) => Promise<unknown> }
      ).confirmPayment(orderId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["enrollments"] });
      qc.invalidateQueries({ queryKey: ["payments"] });
    },
  });
}

export function useGetPayments() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["payments"],
    queryFn: async () => {
      if (!actor) return [];
      return (
        actor as unknown as { getPayments: () => Promise<unknown[]> }
      ).getPayments();
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Student Profile ──────────────────────────────────────────────────────────

export function useGetStudentProfile() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["student-profile"],
    queryFn: async () => {
      if (!actor) return null;
      return (
        actor as unknown as { getStudentProfile: () => Promise<unknown> }
      ).getStudentProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpsertStudentProfile() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (profile: Record<string, unknown>) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          upsertStudentProfile: (
            p: Record<string, unknown>,
          ) => Promise<unknown>;
        }
      ).upsertStudentProfile(profile);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["student-profile"] }),
  });
}

// ─── Admin Stats ──────────────────────────────────────────────────────────────

export function useGetAdminStats() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      if (!actor) return null;
      return (
        actor as unknown as { getAdminStats: () => Promise<unknown> }
      ).getAdminStats();
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Projects ────────────────────────────────────────────────────────────────

export function useGetProjects() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      if (!actor) return [];
      return (
        actor as unknown as { getProjects: () => Promise<unknown[]> }
      ).getProjects();
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Internships ─────────────────────────────────────────────────────────────

export function useGetInternships() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["internships"],
    queryFn: async () => {
      if (!actor) return [];
      return (
        actor as unknown as { getInternships: () => Promise<unknown[]> }
      ).getInternships();
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Workshop Bookings ────────────────────────────────────────────────────────

export function useCreateWorkshopBooking() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (booking: Record<string, unknown>) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          createWorkshopBooking: (
            b: Record<string, unknown>,
          ) => Promise<unknown>;
        }
      ).createWorkshopBooking(booking);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["workshop-bookings"] }),
  });
}

export function useGetWorkshopBookings() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["workshop-bookings"],
    queryFn: async () => {
      if (!actor) return [];
      return (
        actor as unknown as { getWorkshopBookings: () => Promise<unknown[]> }
      ).getWorkshopBookings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateWorkshopBookingStatus() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          updateWorkshopBookingStatus: (
            id: string,
            status: string,
          ) => Promise<unknown>;
        }
      ).updateWorkshopBookingStatus(id, status);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["workshop-bookings"] }),
  });
}

// ─── Contact & Newsletter ─────────────────────────────────────────────────────

export function useSubmitContactMessage() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async (msg: Record<string, unknown>) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          submitContactMessage: (
            m: Record<string, unknown>,
          ) => Promise<unknown>;
        }
      ).submitContactMessage(msg);
    },
  });
}

export function useSubscribeNewsletter() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async (email: string) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          subscribeNewsletter: (e: string) => Promise<unknown>;
        }
      ).subscribeNewsletter(email);
    },
  });
}
