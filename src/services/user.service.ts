import { env } from "@/env";
import { cookies } from "next/headers";

const AUTH_URL = env.AUTH_URL;

export const userService = {
  getSession: async function () {
    try {
      const cookieStore = await cookies();

      const res = await fetch(`${AUTH_URL}/get-session`, {
        headers: {
          Cookie: cookieStore.toString(),
        },
        cache: "no-store",
      });

      const session = await res.json();

      if (session === null) {
        return { data: null, error: { message: "Session is missing." } };
      }

      return { data: session, error: null };
    } catch (err) {
      console.error(err);
      return { data: null, error: { message: "Something Went Wrong" } };
    }
  },
};





export const getAllUsers = async () => {
  const cookieStore = await cookies();

  const res = await fetch("http://localhost:5000/admin/getalluser", {
    headers: {
      Cookie: cookieStore.toString(),
    },
    cache: "no-store",
  });



  if (!res.ok) {
    throw new Error("Failed to fetch users");
  }

  return res.json();
};