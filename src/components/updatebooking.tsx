
// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import {
//   Calendar,
//   Clock,
//   User,
//   BookOpen,
//   Save,
//   ArrowLeft,
//   Loader2,
// } from "lucide-react";

// import { bookingService } from "@/services/booking.service";

// interface Booking {
//   id: string;
//   sessionDate: string;
//   status:
//     | "PENDING"
//     | "CONFIRMED"
//     | "COMPLETED"
//     | "CANCELLED"
//     | "REJECTED";
//   notes?: string | null;

//   student?: {
//     id: string;
//     name: string;
//     email: string;
//     phone?: string | null;
//     image?: string | null;
//   };

//   tutor?: {
//     id: string;
//     name: string;
//     email: string;

//     tutorProfile?: {
//       qualification?: string | null;
//       experience?: number | null;

//       category?: {
//         id: string;
//         name: string;
//         slug: string;
//       } | null;
//     } | null;
//   };

//   slot?: {
//     id: string;
//     daysOfWeek: string;
//     startTime: string;
//     endTime: string;
//     maxStudents: number;
//     bookedStudents: number;
//     price: string;
//     sessionType: "ONLINE" | "OFFLINE";
//     meetingLink?: string | null;
//     isActive: boolean;
//   };
// }

// interface UpdateBookingProps {
//   booking: Booking | null;
// }

// export default function UpdateBooking({
//   booking,
// }: UpdateBookingProps) {
//   const router = useRouter();

//   const [status, setStatus] = useState<
//     Booking["status"]
//   >(booking?.status ?? "PENDING");

//   const [notes, setNotes] = useState(
//     booking?.notes ?? ""
//   );

//   const [sessionDate, setSessionDate] =
//     useState(
//       booking?.sessionDate
//         ? new Date(booking.sessionDate)
//             .toISOString()
//             .slice(0, 16)
//         : ""
//     );

//   const [loading, setLoading] =
//     useState(false);

//   // =====================================================
//   // BOOKING NOT FOUND
//   // =====================================================

//   if (!booking) {
//     return (
//       <div className="flex min-h-[70vh] items-center justify-center p-6">
//         <div className="w-full max-w-md rounded-3xl border bg-white p-8 text-center shadow-sm">

//           <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
//             <BookOpen className="h-7 w-7 text-red-500" />
//           </div>

//           <h2 className="text-xl font-semibold text-slate-900">
//             Booking not found
//           </h2>

//           <p className="mt-2 text-sm text-slate-500">
//             The booking you are trying to update
//             could not be found.
//           </p>

//           <button
//             onClick={() =>
//               router.push(
//                 "/admin-dashboard/booking"
//               )
//             }
//             className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
//           >
//             <ArrowLeft className="h-4 w-4" />
//             Back to Bookings
//           </button>
//         </div>
//       </div>
//     );
//   }

//   // =====================================================
//   // UPDATE
//   // =====================================================

//   const handleSubmit = async (
//     e: React.FormEvent
//   ) => {
//     e.preventDefault();

//     try {
//       setLoading(true);

//       await bookingService.updateBooking(
//         booking.id,
//         {
//           status,
//           notes,
//           sessionDate: sessionDate
//             ? new Date(sessionDate).toISOString()
//             : undefined,
//         }
//       );

//       alert(
//         "Booking updated successfully"
//       );

//       router.push(
//         "/admin-dashboard/booking"
//       );

//       router.refresh();

//     } catch (error) {
//       console.error(error);

//       alert(
//         error instanceof Error
//           ? error.message
//           : "Failed to update booking"
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-slate-50 p-6">

//       <div className="mx-auto max-w-5xl">

//         {/* Header */}

//         <div className="mb-6 flex items-center justify-between">

//           <div>
//             <p className="text-sm font-medium text-indigo-600">
//               Booking Management
//             </p>

//             <h1 className="mt-1 text-2xl font-bold text-slate-900">
//               Update Booking
//             </h1>

//             <p className="mt-1 text-sm text-slate-500">
//               Manage booking status and schedule.
//             </p>
//           </div>

//           <button
//             onClick={() =>
//               router.push(
//                 "/admin-dashboard/booking"
//               )
//             }
//             className="inline-flex items-center gap-2 rounded-xl border bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50"
//           >
//             <ArrowLeft className="h-4 w-4" />
//             Back
//           </button>

//         </div>

//         {/* Main Card */}

//         <div className="overflow-hidden rounded-3xl border bg-white shadow-sm">

//           {/* Student / Tutor */}

//           <div className="grid gap-6 border-b p-6 md:grid-cols-2">

//             {/* Student */}

//             <div className="rounded-2xl bg-slate-50 p-5">

//               <div className="mb-4 flex items-center gap-2">
//                 <User className="h-5 w-5 text-indigo-600" />

//                 <h2 className="font-semibold text-slate-900">
//                   Student
//                 </h2>
//               </div>

//               <div className="flex items-center gap-4">

//                 {booking.student?.image ? (
//                   <img
//                     src={
//                       booking.student.image
//                     }
//                     alt={
//                       booking.student.name
//                     }
//                     className="h-12 w-12 rounded-full object-cover"
//                   />
//                 ) : (
//                   <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
//                     <User className="h-6 w-6" />
//                   </div>
//                 )}

//                 <div>
//                   <p className="font-semibold text-slate-900">
//                     {booking.student?.name ??
//                       "Unknown Student"}
//                   </p>

//                   <p className="text-sm text-slate-500">
//                     {booking.student?.email ??
//                       "No email"}
//                   </p>
//                 </div>

//               </div>
//             </div>

//             {/* Tutor */}

//             <div className="rounded-2xl bg-slate-50 p-5">

//               <div className="mb-4 flex items-center gap-2">
//                 <BookOpen className="h-5 w-5 text-indigo-600" />

//                 <h2 className="font-semibold text-slate-900">
//                   Tutor
//                 </h2>
//               </div>

//               <p className="font-semibold text-slate-900">
//                 {booking.tutor?.name ??
//                   "Unknown Tutor"}
//               </p>

//               <p className="text-sm text-slate-500">
//                 {booking.tutor?.email ??
//                   "No email"}
//               </p>

//               <p className="mt-2 text-sm text-slate-600">
//                 {booking.tutor?.tutorProfile
//                   ?.qualification ??
//                   "No qualification"}
//               </p>

//             </div>

//           </div>

//           {/* Form */}

//           <form
//             onSubmit={handleSubmit}
//             className="space-y-6 p-6"
//           >

//             {/* Status */}

//             <div>
//               <label className="mb-2 block text-sm font-medium text-slate-700">
//                 Booking Status
//               </label>

//               <select
//                 value={status}
//                 onChange={(e) =>
//                   setStatus(
//                     e.target.value as Booking["status"]
//                   )
//                 }
//                 className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
//               >
//                 <option value="PENDING">
//                   Pending
//                 </option>

//                 <option value="CONFIRMED">
//                   Confirmed
//                 </option>

//                 <option value="COMPLETED">
//                   Completed
//                 </option>

//                 <option value="CANCELLED">
//                   Cancelled
//                 </option>

//                 <option value="REJECTED">
//                   Rejected
//                 </option>
//               </select>
//             </div>

//             {/* Schedule */}

//             <div>

//               <label className="mb-2 block text-sm font-medium text-slate-700">
//                 Session Date & Time
//               </label>

//               <div className="relative">

//                 <Calendar className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

//                 <input
//                   type="datetime-local"
//                   value={sessionDate}
//                   onChange={(e) =>
//                     setSessionDate(
//                       e.target.value
//                     )
//                   }
//                   className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
//                 />

//               </div>

//             </div>

//             {/* Current Slot */}

//             {booking.slot && (
//               <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-5">

//                 <div className="flex items-center gap-3">

//                   <Clock className="h-5 w-5 text-indigo-600" />

//                   <div>
//                     <p className="text-sm font-medium text-indigo-900">
//                       Current Schedule
//                     </p>

//                     <p className="mt-1 text-sm text-indigo-700">
//                       {booking.slot.daysOfWeek}
//                       {" · "}
//                       {booking.slot.startTime}
//                       {" - "}
//                       {booking.slot.endTime}
//                     </p>
//                   </div>

//                 </div>

//               </div>
//             )}

//             {/* Notes */}

//             <div>

//               <label className="mb-2 block text-sm font-medium text-slate-700">
//                 Notes
//               </label>

//               <textarea
//                 value={notes}
//                 onChange={(e) =>
//                   setNotes(e.target.value)
//                 }
//                 rows={4}
//                 placeholder="Add booking notes..."
//                 className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
//               />

//             </div>

//             {/* Submit */}

//             <div className="flex justify-end border-t pt-6">

//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
//               >

//                 {loading ? (
//                   <>
//                     <Loader2 className="h-4 w-4 animate-spin" />
//                     Saving...
//                   </>
//                 ) : (
//                   <>
//                     <Save className="h-4 w-4" />
//                     Save Changes
//                   </>
//                 )}

//               </button>

//             </div>

//           </form>

//         </div>
//       </div>
//     </div>
//   );
// }


"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Calendar,
  Clock,
  User,
  BookOpen,
  Save,
  ArrowLeft,
  Loader2,
} from "lucide-react";

import { bookingService } from "@/services/booking.service";

interface Booking {
  id: string;
  sessionDate: string;
  status:
    | "PENDING"
    | "CONFIRMED"
    | "COMPLETED"
    | "CANCELLED"
    | "REJECTED";
  notes?: string | null;

  student?: {
    id: string;
    name: string;
    email: string;
    phone?: string | null;
    image?: string | null;
  };

  tutor?: {
    id: string;
    name: string;
    email: string;

    tutorProfile?: {
      qualification?: string | null;
      experience?: number | null;

      category?: {
        id: string;
        name: string;
        slug: string;
      } | null;
    } | null;
  };

  slot?: {
    id: string;
    daysOfWeek: string;
    startTime: string;
    endTime: string;
    maxStudents: number;
    bookedStudents: number;
    price: string;
    sessionType: "ONLINE" | "OFFLINE";
    meetingLink?: string | null;
    isActive: boolean;
  };
}

interface UpdateBookingProps {
  booking: Booking | null;
}

// Helper: Convert UTC string to HTML datetime-local format (YYYY-MM-DDTHH:mm)
function formatToLocalDateTimeInput(dateString?: string | null): string {
  if (!dateString) return "";
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return "";

  const pad = (num: number) => String(num).padStart(2, "0");
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());

  return `${year}-${month}-${day}T${hours}:${minutes}`;
}

export default function UpdateBooking({ booking }: UpdateBookingProps) {
  const router = useRouter();

  const [status, setStatus] = useState<Booking["status"]>(
    booking?.status ?? "PENDING"
  );
  const [notes, setNotes] = useState(booking?.notes ?? "");
  const [sessionDate, setSessionDate] = useState(
    formatToLocalDateTimeInput(booking?.sessionDate)
  );
  const [loading, setLoading] = useState(false);

  if (!booking) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center p-6">
        <div className="w-full max-w-md rounded-3xl border bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
            <BookOpen className="h-7 w-7 text-red-500" />
          </div>

          <h2 className="text-xl font-semibold text-slate-900">
            Booking not found
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            The booking you are trying to update could not be found.
          </p>

          <button
            onClick={() => router.push("/admin-dashboard/bookings")}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Bookings
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      // Construct a clean ISO string using Date constructor
      const formattedSessionDate = sessionDate
        ? new Date(sessionDate).toISOString()
        : undefined;

      await bookingService.updateBooking(booking.id, {
        status,
        notes,
        sessionDate: formattedSessionDate,
      });

      alert("Booking updated successfully");
      router.push("/admin-dashboard/booking");
      router.refresh();
    } catch (error) {
      console.error("Update error:", error);
      alert(
        error instanceof Error
          ? error.message
          : "Failed to update booking"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-indigo-600">
              Booking Management
            </p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900">
              Update Booking
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage booking status and schedule.
            </p>
          </div>

          <button
            onClick={() => router.push("/admin-dashboard/bookings")}
            className="inline-flex items-center gap-2 rounded-xl border bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
        </div>

        {/* Main Card */}
        <div className="overflow-hidden rounded-3xl border bg-white shadow-sm">
          {/* Student & Tutor info */}
          <div className="grid gap-6 border-b p-6 md:grid-cols-2">
            <div className="rounded-2xl bg-slate-50 p-5">
              <div className="mb-4 flex items-center gap-2">
                <User className="h-5 w-5 text-indigo-600" />
                <h2 className="font-semibold text-slate-900">Student</h2>
              </div>
              <div className="flex items-center gap-4">
                {booking.student?.image ? (
                  <img
                    src={booking.student.image}
                    alt={booking.student.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                    <User className="h-6 w-6" />
                  </div>
                )}
                <div>
                  <p className="font-semibold text-slate-900">
                    {booking.student?.name ?? "Unknown Student"}
                  </p>
                  <p className="text-sm text-slate-500">
                    {booking.student?.email ?? "No email"}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-slate-50 p-5">
              <div className="mb-4 flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-indigo-600" />
                <h2 className="font-semibold text-slate-900">Tutor</h2>
              </div>
              <p className="font-semibold text-slate-900">
                {booking.tutor?.name ?? "Unknown Tutor"}
              </p>
              <p className="text-sm text-slate-500">
                {booking.tutor?.email ?? "No email"}
              </p>
              <p className="mt-2 text-sm text-slate-600">
                {booking.tutor?.tutorProfile?.qualification ??
                  "No qualification"}
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6 p-6">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Booking Status
              </label>
              <select
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value as Booking["status"])
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              >
                <option value="PENDING">Pending</option>
                <option value="CONFIRMED">Confirmed</option>
                <option value="COMPLETED">Completed</option>
                <option value="CANCELLED">Cancelled</option>
                <option value="REJECTED">Rejected</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Session Date & Time
              </label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="datetime-local"
                  value={sessionDate}
                  onChange={(e) => setSessionDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>
            </div>

            {booking.slot && (
              <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-indigo-600" />
                  <div>
                    <p className="text-sm font-medium text-indigo-900">
                      Current Schedule
                    </p>
                    <p className="mt-1 text-sm text-indigo-700">
                      {booking.slot.daysOfWeek} · {booking.slot.startTime} -{" "}
                      {booking.slot.endTime}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Notes
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={4}
                placeholder="Add booking notes..."
                className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            <div className="flex justify-end border-t pt-6">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}