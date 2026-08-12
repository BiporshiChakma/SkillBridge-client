import { cookies } from "next/headers";
import { redirect } from "next/navigation";
// import BookingDetailsUI, { BookingData } from "./BookingDetailsUI";
import BookingDetails from "@/components/bookingDetails";

async function getBooking(id: string): Promise<any> {
  const cookieStore = await cookies();
  
  // Forward all browser cookies directly to backend
  const cookieHeader = cookieStore.toString();

  // If you also store token under a specific cookie key like 'accessToken' or 'token':
  const token = cookieStore.get("accessToken")?.value || cookieStore.get("token")?.value;

  const res = await fetch(`http://localhost:5000/booking/${id}`, {
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
      // Option A: Forward all cookies
      Cookie: cookieHeader,
      // Option B: Forward Bearer token if present
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  // If unauthorized, redirect user to login page
  if (res.status === 401) {
    redirect("/login");
  }

  if (!res.ok) {
    throw new Error(`Failed to fetch booking. HTTP status: ${res.status}`);
  }

  const result = await res.json();
  return result.data;
}

export default async function BookingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const booking = await getBooking(id);

  return <BookingDetails booking={booking} />;

}