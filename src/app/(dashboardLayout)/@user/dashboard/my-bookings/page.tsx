import BookingList from "@/components/booking-list";
import { bookingService } from "@/services/booking.service";


export default async function BookingsPage() {
  const bookings = await bookingService.getMyBookings();


  return <BookingList bookings={bookings} />;
}