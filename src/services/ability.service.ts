import { cookies } from "next/headers";
import { env } from "@/env";

const API_URL = env.NEXT_PUBLIC_API_URL;

export interface AvailabilitySlot {
  id: string;
  tutorId: string;
  daysOfWeek: string;
  startTime: string;
  endTime: string;
  maxStudents: number;
  bookedStudents: number;
  price: string;
  meetingLink: string;
  sessionType: "ONLINE" | "OFFLINE";
  isActive: boolean;
  createdAt: string;
  updatedAt: string;

  tutor: {
    id: string;
    userId: string;
    qualification: string;
    experience: number;
    hourlyRate: string;

    user: {
      id: string;
      name: string;
      email: string;
      phone: string | null;
      profileImage: string | null;
    };

    category: {
      id: string;
      name: string;
      slug: string;
    };
  };
}

export const availabilityService = {
  // ===========================
  // Get All Slots
  // ===========================
  async getAllSlots(): Promise<AvailabilitySlot[]> {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/ability`, {
      method: "GET",
      cache: "no-store",
      headers: {
        Cookie: cookieStore.toString(),
      },
    });

    if (!res.ok) {
      const text = await res.text();

      console.error("Status:", res.status);
      console.error("Response:", text);

      throw new Error(`Failed to fetch slots (${res.status})`);
    }

    const result = await res.json();

    return result.data;
  },

  // ===========================
  // Get Single Slot
  // ===========================
  async getSingleSlot(
    id: string
  ): Promise<AvailabilitySlot> {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/ability/${id}`, {
      method: "GET",
      cache: "no-store",
      headers: {
        Cookie: cookieStore.toString(),
      },
    });

    if (!res.ok) {
      const text = await res.text();

      console.error("Status:", res.status);
      console.error("Response:", text);

      throw new Error(`Slot not found (${res.status})`);
    }

    const result = await res.json();

    return result.data;
  },
};