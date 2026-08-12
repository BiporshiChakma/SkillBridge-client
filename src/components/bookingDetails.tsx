import Link from "next/link";
import {
  Calendar,
  Clock,
  DollarSign,
  Users,
  Video,
  User,
  Phone,
  Mail,
  GraduationCap,
  BookOpen,
  Briefcase,
  Star,
  CheckCircle2,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

// Exact TypeScript types matching your API response
export type Booking = {
  id: string;
  sessionDate: string;
  status: string;
  notes?: string | null;
  tutor: {
    name: string;
    email: string;
    phone: string | null;
    tutorProfile?: {
      category?: { name: string };
      qualification?: string;
      experience?: number;
    };
  };
  slot: {
    daysOfWeek: string;
    startTime: string;
    endTime: string;
    price: string;
    maxStudents: number;
    bookedStudents: number;
    sessionType: string;
    meetingLink: string | null;
    isActive: boolean;
  } | null;
  review: {
    rating: number;
    comment: string;
    createdAt: string;
  } | null;
};

type BookingDetailsProps = {
  booking: Booking;
};

export default function BookingDetails({ booking }: BookingDetailsProps) {
  if (!booking) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center rounded-3xl border bg-white p-8 text-center">
        <BookOpen className="mb-5 h-16 w-16 text-blue-500" />
        <h2 className="text-3xl font-bold">Booking Not Found</h2>
        <p className="mt-3 text-gray-500">
          We couldn't retrieve details for this booking session.
        </p>
      </div>
    );
  }

  const { tutor, slot, review, status, sessionDate, notes } = booking;

  return (
    <div className="mx-auto max-w-5xl p-4 sm:p-6 lg:p-8">
      <Card className="overflow-hidden rounded-3xl border-0 shadow-lg transition-all duration-300 hover:shadow-2xl">
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-8 text-white">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex items-center gap-5">
              <Avatar className="h-20 w-20 border-4 border-white shadow-md">
                <AvatarFallback className="bg-white text-3xl font-bold text-blue-600">
                  {tutor?.name?.charAt(0)?.toUpperCase() || "T"}
                </AvatarFallback>
              </Avatar>

              <div>
                <h1 className="text-3xl font-bold">{tutor?.name || "Unknown Tutor"}</h1>

                <p className="mt-1 flex items-center gap-2 text-blue-100">
                  <Mail size={16} />
                  {tutor?.email}
                </p>

                {tutor?.phone ? (
                  <p className="mt-1 flex items-center gap-2 text-blue-100">
                    <Phone size={16} />
                    {tutor.phone}
                  </p>
                ) : (
                  <p className="mt-1 flex items-center gap-2 text-blue-200 text-sm">
                    <Phone size={16} /> Phone not available
                  </p>
                )}
              </div>
            </div>

            <Badge className="h-fit px-6 py-2.5 bg-white text-blue-700 text-sm font-semibold shadow-sm self-start lg:self-center">
              <CheckCircle2 className="mr-2 h-4 w-4 text-emerald-600" />
              {status}
            </Badge>
          </div>
        </div>

        <CardContent className="space-y-8 p-8">
          {/* Tutor Overview */}
          <div>
            <h3 className="mb-5 text-xl font-bold text-gray-800">
              Tutor Details
            </h3>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <InfoCard
                icon={<BookOpen size={20} />}
                title="Subject"
                value={tutor?.tutorProfile?.category?.name || "General"}
              />

              <InfoCard
                icon={<GraduationCap size={20} />}
                title="Qualification"
                value={tutor?.tutorProfile?.qualification || "Verified Tutor"}
              />

              <InfoCard
                icon={<Briefcase size={20} />}
                title="Experience"
                value={
                  tutor?.tutorProfile?.experience
                    ? `${tutor.tutorProfile.experience} Years`
                    : "Not Specified"
                }
              />

              {/* <InfoCard
                icon={<Calendar size={20} />}
                title="Session Date"
                value={
                  sessionDate
                    ? new Date(sessionDate).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })
                    : "N/A"
                }
              /> */}
            </div>
          </div>

          {/* Session Details */}
          {slot && (
            <div className="rounded-3xl bg-slate-50 p-6 border border-slate-100">
              <h3 className="mb-6 text-xl font-bold text-gray-800">
                Session Details
              </h3>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <InfoCard
                  icon={<Calendar size={20} />}
                  title="Day"
                  value={slot.daysOfWeek}
                />

                <InfoCard
                  icon={<Clock size={20} />}
                  title="Time"
                  value={`${slot.startTime} - ${slot.endTime}`}
                />

                <InfoCard
                  icon={<DollarSign size={20} />}
                  title="Price"
                  value={`৳${slot.price}`}
                />

                <InfoCard
                  icon={<Users size={20} />}
                  title="Enrolled"
                  value={`${slot.bookedStudents}/${slot.maxStudents}`}
                />
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 text-sm text-gray-700">
                <div>
                  <span className="font-semibold text-gray-900">
                    Session Type:
                  </span>{" "}
                  <span className="inline-block rounded-full bg-blue-100 px-3 py-0.5 text-xs font-semibold text-blue-800">
                    {slot.sessionType}
                  </span>
                </div>

                <div>
                  <span className="font-semibold text-gray-900">Slot Status:</span>{" "}
                  {slot.isActive ? (
                    <span className="text-emerald-600 font-medium">🟢 Active</span>
                  ) : (
                    <span className="text-rose-600 font-medium">🔴 Inactive</span>
                  )}
                </div>
              </div>

              {slot.meetingLink && (
                <div className="mt-6">
                  <Button
                    asChild
                    className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md transition-all hover:from-blue-700 hover:to-indigo-700"
                  >
                    <Link href={slot.meetingLink} target="_blank">
                      <Video className="mr-2 h-4 w-4" />
                      Join Meeting
                    </Link>
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* Student Notes */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
            <h3 className="mb-3 flex items-center gap-2 text-xl font-bold text-gray-800">
              <User className="text-blue-600" />
              Student Notes
            </h3>

            <p className="leading-relaxed text-gray-600">
              {notes || "No extra notes provided for this booking."}
            </p>
          </div>

          {/* Review Section */}
          {review ? (
            <div className="rounded-3xl border border-yellow-200 bg-yellow-50/50 p-6">
              <h3 className="mb-3 flex items-center gap-2 text-xl font-bold text-gray-800">
                <Star className="fill-yellow-400 text-yellow-400" />
                Session Review
              </h3>

              <div className="text-2xl font-bold text-amber-700">
                ⭐ {review.rating}/5
              </div>

              <p className="mt-2 text-gray-700 leading-relaxed">
                {review.comment}
              </p>

              <p className="mt-4 text-xs font-medium text-gray-400">
                Submitted on{" "}
                {new Date(review.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-gray-200 p-8 text-center text-gray-500 bg-gray-50/50">
              No review submitted yet.
            </div>
          )}
        </CardContent>
      </Card>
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
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-200 hover:shadow-md">
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
        {icon}
      </div>

      <p className="text-xs font-medium text-gray-400 uppercase tracking-wide">
        {title}
      </p>

      <h4 className="mt-1 text-base font-semibold text-gray-800 break-words">
        {value}
      </h4>
    </div>
  );
}