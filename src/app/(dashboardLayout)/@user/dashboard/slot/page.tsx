import Link from "next/link";
import {
  Calendar,
  Clock,
  DollarSign,
  Users,
  GraduationCap,
  BookOpen,
  Video,
  User,
  BadgeCheck,
} from "lucide-react";

import { availabilityService } from "@/services/ability.service";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default async function AvailabilityPage() {
  const slots = await availabilityService.getAllSlots();

  return (
    <div className="mx-auto max-w-5xl p-5">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold">
          Find Your Tutor
        </h1>

        <p className="mt-2 text-muted-foreground">
          Choose a tutor and book your preferred
          learning session.
        </p>
      </div>

      {slots.length === 0 ? (
        <Card>
          <CardContent className="py-20 text-center">
            <BookOpen className="mx-auto mb-5 h-14 w-14 text-gray-400" />

            <h2 className="text-2xl font-bold">
              No Slots Available
            </h2>

            <p className="mt-2 text-muted-foreground">
              Tutors haven't published any
              availability yet.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {slots.map((slot) => (
            <Card
              key={slot.id}
              className="overflow-hidden rounded-3xl border-0 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
            >
              {/* Header */}

              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16 border-4 border-white">
                    <AvatarFallback className="bg-white text-xl font-bold text-blue-700">
                      {slot.tutor.user.name
                        .charAt(0)
                        .toUpperCase()}
                    </AvatarFallback>
                  </Avatar>

                  <div>
                    <h2 className="text-xl font-bold">
                      {slot.tutor.user.name}
                    </h2>

                    <p className="text-sm text-blue-100">
                      {slot.tutor.user.email}
                    </p>
                  </div>
                </div>
              </div>

              <CardContent className="space-y-5 p-6">
                <Badge className="rounded-full">
                  {slot.tutor.category.name}
                </Badge>

                <div className="grid grid-cols-2 gap-4">
                  <InfoCard
                    icon={<Calendar size={18} />}
                    title="Days"
                    value={slot.daysOfWeek}
                  />

                  <InfoCard
                    icon={<Clock size={18} />}
                    title="Time"
                    value={`${slot.startTime} - ${slot.endTime}`}
                  />

                  <InfoCard
                    icon={<DollarSign size={18} />}
                    title="Price"
                    value={`৳${slot.price}`}
                  />

                  <InfoCard
                    icon={<Users size={18} />}
                    title="Seats"
                    value={`${slot.bookedStudents}/${slot.maxStudents}`}
                  />

                  <InfoCard
                    icon={<GraduationCap size={18} />}
                    title="Experience"
                    value={`${slot.tutor.experience} Years`}
                  />

                  <InfoCard
                    icon={<User size={18} />}
                    title="Qualification"
                    value={slot.tutor.qualification}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Badge
                    variant={
                      slot.sessionType ===
                      "ONLINE"
                        ? "default"
                        : "secondary"
                    }
                  >
                    {slot.sessionType ===
                    "ONLINE" ? (
                      <>
                        <Video className="mr-1 h-4 w-4" />
                        Online
                      </>
                    ) : (
                      "Offline"
                    )}
                  </Badge>

                  {slot.isActive ? (
                    <Badge className="bg-green-600">
                      <BadgeCheck className="mr-1 h-4 w-4" />
                      Available
                    </Badge>
                  ) : (
                    <Badge variant="destructive">
                      Closed
                    </Badge>
                  )}
                </div>

                <Link
                  href={`/dashboard/booking/${slot.id}`}
                >
                  <Button className="mt-3 w-full rounded-xl py-6 text-base">
                    Book This Session
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function InfoCard({
  icon,
  title,
  value,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-slate-50 p-4">
      <div className="mb-2 flex items-center gap-2 text-blue-600">
        {icon}
      </div>

      <p className="text-xs text-gray-500">
        {title}
      </p>

      <p className="mt-1 text-sm font-semibold">
        {value}
      </p>
    </div>
  );
}



