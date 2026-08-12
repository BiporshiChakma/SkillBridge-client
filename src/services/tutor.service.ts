import { env } from "@/env";

const API_URL = env.NEXT_PUBLIC_API_URL;

export interface TutorProfilePayload {
  category: string;
  bio: string;
  qualification: string;
  experience: number;
  hourlyRate: number;
}
  export interface CategoryPayload {
  name: string;
  slug: string;
}
export interface AvailabilityPayload {
  daysOfWeek: string;
  startTime: string;
  endTime: string;
  maxStudents: number;
  price: number;
  meetingLink?: string;
  sessionType: "ONLINE" | "OFFLINE";
}


export const tutorService = {
  async createTutorProfile(data: TutorProfilePayload) {
    const res = await fetch(`${API_URL}/tutors`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    if (!res.ok) {
      throw new Error(result.message || "Failed to create tutor profile");
    }

    return result;
  },



async getTutorProfile(userId: string) {
  const res = await fetch(
    `${API_URL}/tutors/me`,
    {
      credentials: "include",
    }
  );

  const result = await res.json();

  if (!res.ok) {
    throw new Error(result.message);
  }

  return result.data;
},

  async updateTutorProfile(
    id: string,
    data: Partial<TutorProfilePayload>
  ) {
    const res = await fetch(`${API_URL}/tutors/${id}`, {
      method: "PATCH",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    if (!res.ok) {
      throw new Error(result.message || "Failed to update tutor profile");
    }

    return result;
  },

  async createCategory(data: CategoryPayload) {
    const res = await fetch(`${API_URL}/category`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    if (!res.ok) {
      throw new Error(result.message || "Failed to create category");
    }

    return result;
  },

  async getCategories() {
    const res = await fetch(`${API_URL}/category`, {
      credentials: "include",
      cache: "no-store",
    });

    const result = await res.json();

    if (!res.ok) {
      throw new Error(result.message);
    }

    return result.data;
  },
   async createSlot(data: AvailabilityPayload) {
    const res = await fetch(`${API_URL}/ability`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    if (!res.ok) {
      throw new Error(result.message || "Failed to create slot");
    }

    return result;
  },
    async updateSlot(
    slotId: string,
    data: AvailabilityPayload
  ) {
    const res = await fetch(`${API_URL}/ability/${slotId}`, {
      method: "PUT",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    if (!res.ok) {
      throw new Error(result.message);
    }

    return result;
  },


};

