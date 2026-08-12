
const API_URL = process.env.NEXT_PUBLIC_API_URL!;

export interface UpdateBookingPayload {
  status?:
    | "PENDING"
    | "CONFIRMED"
    | "COMPLETED"
    | "CANCELLED"
    | "REJECTED";

  notes?: string;
  sessionDate?: string;
  slotId?: string;
}

export const bookingService = {

  // =====================================================
  // GET MY BOOKINGS
  // =====================================================
  async getMyBookings() {
    const res = await fetch(
      `${API_URL}/booking`,
      {
        method: "GET",
        credentials: "include",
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
  },

  // =====================================================
  // UPDATE BOOKING
  // =====================================================
  async updateBooking(
    id: string,
    data: UpdateBookingPayload
  ) {
    const res = await fetch(
      `${API_URL}/booking/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(data),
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
          "Failed to update booking"
      );
    }

    return result.data;
  },
};

