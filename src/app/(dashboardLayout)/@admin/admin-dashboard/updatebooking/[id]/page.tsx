
import Link from "next/link";
import { AlertCircle } from "lucide-react";

import UpdateBooking from "@/components/updatebooking";
import { getBookingById } from "@/services/bookings.service";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function UpdateBookingPage({
  params,
}: PageProps) {
  const { id } = await params;

  try {
    const booking = await getBookingById(id);

    return <UpdateBooking booking={booking} />;
  } catch (error) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-slate-50 p-6">
        <div className="w-full max-w-md rounded-2xl border bg-white p-8 text-center shadow-sm">

          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50">
            <AlertCircle className="h-6 w-6 text-red-600" />
          </div>

          <h1 className="text-xl font-semibold text-slate-900">
            Unable to load booking
          </h1>

          <p className="mt-2 text-sm text-red-600">
            {error instanceof Error
              ? error.message
              : "Something went wrong"}
          </p>

          <Link
            href="/admin-dashboard/bookings"
            className="mt-6 inline-flex rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
          >
            Back to Bookings
          </Link>

        </div>
      </div>
    );
  }
}

