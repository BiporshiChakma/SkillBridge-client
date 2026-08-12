
import BookingForm from "@/components/bookingfrom";
import { availabilityService } from "@/services/ability.service";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const slot = await availabilityService.getSingleSlot(id);

    return <BookingForm slot={slot} />;
}