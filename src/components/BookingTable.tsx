
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { bookingService } from "@/services/bookings.service";

type BookingStatus =
  | "PENDING"
  | "CONFIRMED"
  | "CANCELLED"
  | "COMPLETED";

interface Booking {
  id: string;
  sessionDate: string;
  status: BookingStatus;
  notes: string | null;

  student: {
    name: string;
    email: string;
  };

  tutor: {
    name: string;
    email: string;
  };

  slot: {
    daysOfWeek: string;
    startTime: string;
    endTime: string;
    price: string;
    sessionType: string;
  };
}

interface BookingTableProps {
  bookings: Booking[];
}

export default function BookingTable({
  bookings,
}: BookingTableProps) {
  const router = useRouter();

  const handleEdit = (id: string) => {
    router.push(`/booking/${id}/edit`);
  };

  const handleView = (id: string) => {
    router.push(`/booking/${id}`);
  };

  return (
    <div className="rounded-xl border bg-white">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left">
                Student
              </th>

              <th className="px-4 py-3 text-left">
                Tutor
              </th>

              <th className="px-4 py-3 text-left">
                Session
              </th>

              <th className="px-4 py-3 text-left">
                Price
              </th>

              <th className="px-4 py-3 text-left">
                Status
              </th>

              <th className="px-4 py-3 text-right">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {bookings.map((booking) => (
              <tr
                key={booking.id}
                className="border-b last:border-0"
              >
                <td className="px-4 py-4">
                  <p className="font-medium">
                    {booking.student.name}
                  </p>

                  <p className="text-xs text-gray-500">
                    {booking.student.email}
                  </p>
                </td>

                <td className="px-4 py-4">
                  <p className="font-medium">
                    {booking.tutor.name}
                  </p>

                  <p className="text-xs text-gray-500">
                    {booking.tutor.email}
                  </p>
                </td>

                <td className="px-4 py-4">
                  <p className="font-medium">
                    {booking.slot.daysOfWeek}
                  </p>

                  <p className="text-xs text-gray-500">
                    {booking.slot.startTime} -{" "}
                    {booking.slot.endTime}
                  </p>
                </td>

                <td className="px-4 py-4">
                  {booking.slot.price}
                </td>

                <td className="px-4 py-4">
                  <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium">
                    {booking.status}
                  </span>
                </td>

                <td className="px-4 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() =>
                        handleView(booking.id)
                      }
                      className="rounded-lg border px-3 py-1.5"
                    >
                      View
                    </button>

                    <button
                      onClick={() =>
                        handleEdit(booking.id)
                      }
                      className="rounded-lg bg-black px-3 py-1.5 text-white"
                    >
                      Edit
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {bookings.length === 0 && (
        <div className="p-8 text-center text-gray-500">
          No bookings found.
        </div>
      )}
    </div>
  );
}

