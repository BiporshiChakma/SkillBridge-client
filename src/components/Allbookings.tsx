
"use client";
import Link from "next/link";

import {
  Calendar,
  Clock,
  MoreHorizontal,
  Video,
  User,
} from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import type { Booking } from "@/services/bookings.service";

interface Props {
  bookings?: Booking[] | null;
}

export default function BookingTable({
  bookings = [],
}: Props) {
  // Always make sure we have an array
  const bookingList = Array.isArray(bookings) ? bookings : [];

  return (
    <div className="w-full overflow-hidden rounded-2xl border bg-white shadow-sm">
      <Table>
        {/* ================= HEADER ================= */}
        <TableHeader>
          <TableRow className="bg-gray-50">
            <TableHead>Student</TableHead>
            <TableHead>Tutor</TableHead>
            <TableHead>Course</TableHead>
            <TableHead>Session</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Type</TableHead>
            <TableHead className="text-right">
              Action
            </TableHead>
          </TableRow>
        </TableHeader>

        {/* ================= BODY ================= */}
        <TableBody>
          {bookingList.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={8}
                className="h-40 text-center"
              >
                <div className="flex flex-col items-center justify-center gap-2">
                  <Calendar className="h-8 w-8 text-gray-400" />

                  <p className="font-medium text-gray-700">
                    No bookings found
                  </p>

                  <p className="text-sm text-gray-500">
                    Your bookings will appear here.
                  </p>
                </div>
              </TableCell>
            </TableRow>
          ) : (
            bookingList.map((booking) => {
              const student = booking?.student;
              const tutor = booking?.tutor;
              const profile = tutor?.tutorProfile;
              const category = profile?.category;
              const slot = booking?.slot;

              return (
                <TableRow
                  key={booking.id}
                  className="hover:bg-gray-50"
                >
                  {/* ================= STUDENT ================= */}
                  <TableCell>
                    <div className="flex items-center gap-3">
                      {student?.image ? (
                        <img
                          src={student.image}
                          alt={student.name || "Student"}
                          className="h-10 w-10 rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
                          <User className="h-5 w-5 text-gray-500" />
                        </div>
                      )}

                      <div className="min-w-0">
                        <p className="truncate font-medium text-gray-900">
                          {student?.name || "Unknown Student"}
                        </p>

                        <p className="max-w-[180px] truncate text-xs text-gray-500">
                          {student?.email || "No email"}
                        </p>
                      </div>
                    </div>
                  </TableCell>

                  {/* ================= TUTOR ================= */}
                  <TableCell>
                    <div>
                      <p className="font-medium text-gray-900">
                        {tutor?.name || "Unknown Tutor"}
                      </p>

                      <p className="text-xs text-gray-500">
                        {profile?.qualification ||
                          "No qualification"}
                      </p>
                    </div>
                  </TableCell>

                  {/* ================= COURSE ================= */}
                  <TableCell>
                    <div>
                      <p className="font-medium text-gray-900">
                        {category?.name || "Unknown Course"}
                      </p>

                      <p className="text-xs text-gray-500">
                        {profile?.experience ?? 0} years experience
                      </p>
                    </div>
                  </TableCell>

                  {/* ================= SESSION ================= */}
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Calendar className="h-4 w-4 text-gray-400" />

                        <span>
                          {booking?.sessionDate
                            ? new Date(
                                booking.sessionDate
                              ).toLocaleDateString()
                            : "No date"}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <Clock className="h-3.5 w-3.5" />

                        <span>
                          {slot?.startTime || "--:--"} -{" "}
                          {slot?.endTime || "--:--"}
                        </span>
                      </div>
                    </div>
                  </TableCell>

                  {/* ================= PRICE ================= */}
                  <TableCell>
                    <span className="font-semibold text-gray-900">
                      ৳{slot?.price ?? "0"}
                    </span>
                  </TableCell>

                  {/* ================= STATUS ================= */}
                  <TableCell>
                    <StatusBadge
                      status={booking?.status || "UNKNOWN"}
                    />
                  </TableCell>

                  {/* ================= TYPE ================= */}
                  <TableCell>
                    {slot?.sessionType === "ONLINE" ? (
                      <Badge
                        variant="outline"
                        className="gap-1 border-blue-200 bg-blue-50 text-blue-700"
                      >
                        <Video className="h-3.5 w-3.5" />
                        Online
                      </Badge>
                    ) : (
                      <Badge
                        variant="outline"
                        className="border-gray-200 bg-gray-50 text-gray-700"
                      >
                        Offline
                      </Badge>
                    )}
                  </TableCell>

                  {/* ================= ACTION ================= */}
                 <TableCell className="text-right">
                <Link
                 href={`/admin-dashboard/updatebooking/${booking.id}`}
                className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm transition-all hover:border-gray-300 hover:bg-gray-50 hover:text-gray-900"
                             >
                   Update
                   </Link>
                </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </div>
  );
}

/* =========================================================
   STATUS BADGE
========================================================= */

function StatusBadge({
  status,
}: {
  status?: string | null;
}) {
  const config: Record<
    string,
    {
      label: string;
      className: string;
    }
  > = {
    PENDING: {
      label: "Pending",
      className:
        "border-yellow-200 bg-yellow-50 text-yellow-700",
    },

    CONFIRMED: {
      label: "Confirmed",
      className:
        "border-green-200 bg-green-50 text-green-700",
    },

    COMPLETED: {
      label: "Completed",
      className:
        "border-blue-200 bg-blue-50 text-blue-700",
    },

    CANCELLED: {
      label: "Cancelled",
      className:
        "border-red-200 bg-red-50 text-red-700",
    },

    REJECTED: {
      label: "Rejected",
      className:
        "border-red-200 bg-red-50 text-red-700",
    },
  };

  const current = config[status || ""] ?? {
    label: status || "Unknown",
    className:
      "border-gray-200 bg-gray-50 text-gray-600",
  };

  return (
    <Badge
      variant="outline"
      className={current.className}
    >
      {current.label}
    </Badge>
  );
}

