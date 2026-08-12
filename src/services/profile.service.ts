import {env} from "@/env";
import { error } from "console";

const API_URL = env.API_URL;

export interface TutorProfilePayload {
  category: string;
  bio: string;
  qualification: string;
  experience: number;
  hourlyRate: number;
}


export const profileService = {
  async createProfile(
    data: TutorProfilePayload,
    token: string
  ) {
    try {
      const res = await fetch(`${API_URL}/tutors`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token.startsWith("Bearer")
            ? token
            : `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || "Failed to create profile");
      }

      return result;
    } catch (error) {
      console.error(error);
      throw error;
    }
  },
};