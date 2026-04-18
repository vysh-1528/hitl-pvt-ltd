import { o as useQueryClient } from "./index-el7liPCn.js";
import { u as useActor, b as useQuery, a as useMutation, c as createActor } from "./backend-BlxH5ZMr.js";
function useGetCourses() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["courses"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCourses();
    },
    enabled: !!actor && !isFetching
  });
}
function useCreateCourse() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (course) => {
      if (!actor) throw new Error("Not connected");
      return actor.createCourse(course);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["courses"] })
  });
}
function useUpdateCourse() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      ...fields
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateCourse(id, fields);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["courses"] })
  });
}
function useGetEnrollments() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["enrollments"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getEnrollments();
    },
    enabled: !!actor && !isFetching
  });
}
function useGetStudentEnrollments() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["student-enrollments"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getStudentEnrollments();
    },
    enabled: !!actor && !isFetching
  });
}
function useGetPayments() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["payments"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPayments();
    },
    enabled: !!actor && !isFetching
  });
}
function useGetStudentProfile() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["student-profile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getStudentProfile();
    },
    enabled: !!actor && !isFetching
  });
}
function useUpsertStudentProfile() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (profile) => {
      if (!actor) throw new Error("Not connected");
      return actor.upsertStudentProfile(profile);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["student-profile"] })
  });
}
function useGetAdminStats() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getAdminStats();
    },
    enabled: !!actor && !isFetching
  });
}
function useGetProjects() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProjects();
    },
    enabled: !!actor && !isFetching
  });
}
function useGetInternships() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["internships"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getInternships();
    },
    enabled: !!actor && !isFetching
  });
}
function useCreateWorkshopBooking() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (booking) => {
      if (!actor) throw new Error("Not connected");
      return actor.createWorkshopBooking(booking);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["workshop-bookings"] })
  });
}
function useGetWorkshopBookings() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["workshop-bookings"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getWorkshopBookings();
    },
    enabled: !!actor && !isFetching
  });
}
function useUpdateWorkshopBookingStatus() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, status }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateWorkshopBookingStatus(id, status);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["workshop-bookings"] })
  });
}
function useSubmitContactMessage() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async (msg) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitContactMessage(msg);
    }
  });
}
function useSubscribeNewsletter() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async (email) => {
      if (!actor) throw new Error("Not connected");
      return actor.subscribeNewsletter(email);
    }
  });
}
export {
  useGetProjects as a,
  useGetInternships as b,
  useCreateWorkshopBooking as c,
  useSubmitContactMessage as d,
  useGetStudentProfile as e,
  useGetEnrollments as f,
  useUpsertStudentProfile as g,
  useGetAdminStats as h,
  useGetPayments as i,
  useGetCourses as j,
  useCreateCourse as k,
  useUpdateCourse as l,
  useGetStudentEnrollments as m,
  useGetWorkshopBookings as n,
  useUpdateWorkshopBookingStatus as o,
  useSubscribeNewsletter as u
};
