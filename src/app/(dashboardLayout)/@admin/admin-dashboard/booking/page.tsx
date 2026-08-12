
import BookingTable from "@/components/Allbookings";
import { getAllBookings } from "@/services/bookings.service";

export default async function BookingsPage() {
  try {
    const bookings = await getAllBookings();

    return (
      <div className="p-6">
        <BookingTable
          bookings={bookings}
        />
      </div>
    );
  } catch (error) {
    return (
      <div className="p-6">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
          <h2 className="font-semibold text-red-700">
            Unable to load bookings
          </h2>

          <p className="mt-2 text-sm text-red-600">
            {error instanceof Error
              ? error.message
              : "Something went wrong"}
          </p>
        </div>
      </div>
    );
  }
}

