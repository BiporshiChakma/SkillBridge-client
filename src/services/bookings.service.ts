
import { cookies } from "next/headers";

const API_URL = process.env.NEXT_PUBLIC_API_URL!;

async function getCookieHeader() {
  const cookieStore = await cookies();

  return cookieStore
    .getAll()
    .map(
      (cookie) =>
        `${cookie.name}=${cookie.value}`
    )
    .join("; ");
}

// =====================================================
// GET ALL BOOKINGS
// SERVER ONLY
// =====================================================

export async function getAllBookings() {
  const cookieHeader =
    await getCookieHeader();

  const res = await fetch(
    `${API_URL}/booking`,
    {
      method: "GET",

      headers: {
        Cookie: cookieHeader,
      },

      cache: "no-store",
    }
  );

  const text = await res.text();

  let result: any;

  try {
    result = JSON.parse(text);
  } catch {
    console.error(
      "Backend returned non-JSON:",
      text
    );

    throw new Error(
      `Invalid server response (${res.status})`
    );
  }

  if (!res.ok || !result.success) {
    throw new Error(
      result?.message ||
        "Failed to fetch bookings"
    );
  }

  return result.data ?? [];
}

// =====================================================
// GET SINGLE BOOKING
// SERVER ONLY
// =====================================================

export async function getBookingById(
  id: string
) {
  const cookieHeader =
    await getCookieHeader();

  const res = await fetch(
    `${API_URL}/booking/${id}`,
    {
      method: "GET",

      headers: {
        Cookie: cookieHeader,
      },

      cache: "no-store",
    }
  );

  const text = await res.text();

  let result: any;

  try {
    result = JSON.parse(text);
  } catch {
    console.error(
      "Backend returned non-JSON:",
      text
    );

    throw new Error(
      `Invalid server response (${res.status})`
    );
  }

  if (!res.ok || !result.success) {
    throw new Error(
      result?.message ||
        "Failed to fetch booking"
    );
  }

  return result.data;
}

