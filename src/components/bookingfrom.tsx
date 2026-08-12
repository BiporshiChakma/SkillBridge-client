// "use client";

// import {
//   Calendar,
//   Clock,
//  DollarSign,
//   BookOpen,
//   GraduationCap,
//   Users,
//   Video,
//   User,
//   CheckCircle,
// } from "lucide-react";

// import { useState } from "react";
// import { useRouter } from "next/navigation";

// type Props = {
//   slot: any;
// };

// export default function BookingForm({
//   slot,
// }: Props) {
//   const router = useRouter();

//   const [notes, setNotes] = useState("");
//   const [loading, setLoading] = useState(false);

//   async function handleBooking() {
//     try {
//       setLoading(true);

//       const res = await fetch(
//         "http://localhost:5000/booking",
//         {
//           method: "POST",
//           credentials: "include",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({
//             slotId: slot.id,
//             sessionDate: new Date().toISOString(),
//             notes,
//           }),
//         }
//       );

//       const result = await res.json();

//       if (!res.ok) {
//         throw new Error(result.message);
//       }

//       alert("🎉 Booking Successful");

//       router.push("/dashboard/bookings");
//       router.refresh();
//     } catch (err: any) {
//       alert(err.message);
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <div className="mx-auto max-w-5xl py-10">

//       <div className="mb-8">
//         <h1 className="text-4xl font-bold">
//           Confirm Your Booking
//         </h1>

//         <p className="mt-2 text-gray-500">
//           Review the session details before confirming your booking.
//         </p>
//       </div>

//       <div className="grid gap-8 lg:grid-cols-3">

//         {/* Left */}

//         <div className="lg:col-span-2 rounded-3xl border bg-white p-8 shadow-sm">

//           <h2 className="mb-6 text-2xl font-semibold">
//             Session Information
//           </h2>

//           <div className="grid gap-5 md:grid-cols-2">

//             <Info
//               icon={<BookOpen size={20} />}
//               title="Subject"
//               value={slot.tutor.category.name}
//             />

//             <Info
//               icon={<User size={20} />}
//               title="Tutor"
//               value={slot.tutor.user.name}
//             />

//             <Info
//               icon={<GraduationCap size={20} />}
//               title="Qualification"
//               value={slot.tutor.qualification}
//             />

//             <Info
//               icon={<Users size={20} />}
//               title="Experience"
//               value={`${slot.tutor.experience} Years`}
//             />

//             <Info
//               icon={<Calendar size={20} />}
//               title="Day"
//               value={slot.daysOfWeek}
//             />

//             <Info
//               icon={<Clock size={20} />}
//               title="Time"
//               value={`${slot.startTime} - ${slot.endTime}`}
//             />

//             <Info
//               icon={<DollarSign size={20} />}
//               title="Price"
//               value={`৳${slot.price}`}
//             />

//             <Info
//               icon={<Video size={20} />}
//               title="Session Type"
//               value={slot.sessionType}
//             />

//             <Info
//               icon={<Users size={20} />}
//               title="Available Seats"
//               value={`${slot.maxStudents - slot.bookedStudents} Remaining`}
//             />
//           </div>

//           <div className="mt-8">
//             <label className="mb-2 block font-medium">
//               Notes
//             </label>

//             <textarea
//               rows={5}
//               value={notes}
//               onChange={(e) =>
//                 setNotes(e.target.value)
//               }
//               placeholder="Tell your tutor what you'd like help with..."
//               className="w-full rounded-xl border p-4 outline-none focus:ring-2 focus:ring-blue-500"
//             />
//           </div>
//         </div>

//         {/* Right */}

//         <div className="rounded-3xl border bg-gradient-to-br from-blue-600 to-indigo-700 p-8 text-white shadow-lg">

//           <CheckCircle
//             className="mb-5"
//             size={45}
//           />

//           <h2 className="text-2xl font-bold">
//             Booking Summary
//           </h2>

//           <div className="mt-8 space-y-4">

//             <Row
//               title="Subject"
//               value={slot.tutor.category.name}
//             />

//             <Row
//               title="Tutor"
//               value={slot.tutor.user.name}
//             />

//             <Row
//               title="Price"
//               value={`৳${slot.price}`}
//             />

//             <Row
//               title="Day"
//               value={slot.daysOfWeek}
//             />

//             <Row
//               title="Time"
//               value={`${slot.startTime} - ${slot.endTime}`}
//             />
//           </div>

//           <button
//             onClick={handleBooking}
//             disabled={loading}
//             className="mt-10 w-full rounded-xl bg-white py-4 text-lg font-semibold text-blue-700 transition hover:scale-[1.02]"
//           >
//             {loading
//               ? "Booking..."
//               : "Confirm Booking"}
//           </button>

//           <p className="mt-5 text-center text-sm text-blue-100">
//             Your tutor will receive the booking request immediately after confirmation.
//           </p>
//         </div>

//       </div>
//     </div>
//   );
// }

// function Info({
//   icon,
//   title,
//   value,
// }: any) {
//   return (
//     <div className="rounded-2xl border bg-gray-50 p-5">
//       <div className="mb-2 flex items-center gap-2 text-blue-600">
//         {icon}
//         <span className="font-medium">
//           {title}
//         </span>
//       </div>

//       <p className="text-lg font-bold">
//         {value}
//       </p>
//     </div>
//   );
// }

// function Row({
//   title,
//   value,
// }: any) {
//   return (
//     <div className="flex justify-between border-b border-white/20 pb-3">
//       <span>{title}</span>

//       <span className="font-semibold">
//         {value}
//       </span>
//     </div>
//   );
// }


"use client";

import {
  Calendar,
  Clock,
  DollarSign,
  BookOpen,
  GraduationCap,
  Users,
  Video,
  User,
  CheckCircle2,
  FileText,
  Sparkles,
  ShieldCheck,
  Award,
  Layers,
  ArrowRight,
} from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface SlotData {
  id: string;
  daysOfWeek: string;
  startTime: string;
  endTime: string;
  price: number;
  sessionType: string;
  maxStudents: number;
  bookedStudents: number;
  tutor: {
    qualification: string;
    experience: number;
    user: {
      name: string;
    };
    category: {
      name: string;
    };
  };
  course?: {
    title?: string;
    description?: string;
    level?: string;
    totalModules?: number;
    curriculumHighlights?: string[];
  };
}

type Props = {
  slot: SlotData;
};

export default function BookingForm({ slot }: Props) {
  const router = useRouter();

  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  // Fallback default course info if not present on slot
  const courseInfo = {
    title: slot.course?.title || `${slot.tutor?.category?.name || "Subject"} Comprehensive Mastery`,
    description:
      slot.course?.description ||
      "An intensive, personalized learning track tailored to master core concepts, problem-solving techniques, and real-world application.",
    level: slot.course?.level || "Intermediate to Advanced",
    totalModules: slot.course?.totalModules || 8,
    curriculumHighlights: slot.course?.curriculumHighlights || [
      "Fundamental & Advanced Concepts breakdown",
      "1-on-1 Interactive Problem Solving",
      "Custom Study Plan & Resource Library",
      "Post-session Practice Assignment & Review",
    ],
  };

  async function handleBooking() {
    try {
      setLoading(true);

      const res = await fetch("http://localhost:5000/booking", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          slotId: slot.id,
          sessionDate: new Date().toISOString(),
          notes,
        }),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || "Failed to confirm booking.");
      }

      alert("🎉 Booking Successful!");

      router.push("/dashboard/my-bookings");
      router.refresh();
    } catch (err: any) {
      alert(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  const seatsRemaining = slot.maxStudents - slot.bookedStudents;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 font-sans antialiased">
      {/* Header */}
      <div className="mb-10 text-center md:text-left">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700 ring-1 ring-inset ring-blue-700/10 mb-3">
          <Sparkles className="h-3.5 w-3.5" /> Direct Tutoring Session
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
          Confirm Your Booking
        </h1>
        <p className="mt-2 text-base text-slate-600">
          Review course details and schedule breakdown before finalizing your reservation.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Main Content Area (8 Cols) */}
        <div className="space-y-8 lg:col-span-7 xl:col-span-8">
          {/* Section 1: Course Details */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 bg-slate-50/50 px-6 py-4">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-blue-600" />
                <h2 className="text-lg font-bold text-slate-900">Course Overview</h2>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-slate-900">{courseInfo.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {courseInfo.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 rounded-xl bg-slate-50 p-4 sm:grid-cols-3">
                <div className="border-r border-slate-200 last:border-r-0 pr-2">
                  <p className="text-xs font-medium text-slate-500">Subject Category</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    {slot.tutor?.category?.name || "N/A"}
                  </p>
                </div>
                <div className="border-r border-slate-200 last:border-r-0 pr-2">
                  <p className="text-xs font-medium text-slate-500">Target Level</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">{courseInfo.level}</p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="text-xs font-medium text-slate-500">Structured Modules</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    {courseInfo.totalModules} Units
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <Layers className="h-4 w-4 text-blue-600" /> Key Curriculum Highlights
                </h4>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {courseInfo.curriculumHighlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Section 2: Session Information Grid */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-lg font-bold text-slate-900 flex items-center gap-2">
              <Calendar className="h-5 w-5 text-blue-600" /> Session & Tutor Info
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <InfoCard
                icon={<User className="h-4 w-4" />}
                title="Tutor"
                value={slot.tutor?.user?.name}
              />
              <InfoCard
                icon={<GraduationCap className="h-4 w-4" />}
                title="Qualification"
                value={slot.tutor?.qualification}
              />
              <InfoCard
                icon={<Award className="h-4 w-4" />}
                title="Experience"
                value={`${slot.tutor?.experience} Years`}
              />
              <InfoCard
                icon={<Video className="h-4 w-4" />}
                title="Session Type"
                value={slot.sessionType}
              />
              <InfoCard
                icon={<Calendar className="h-4 w-4" />}
                title="Day"
                value={slot.daysOfWeek}
              />
              <InfoCard
                icon={<Clock className="h-4 w-4" />}
                title="Time"
                value={`${slot.startTime} - ${slot.endTime}`}
              />
              <InfoCard
                icon={<DollarSign className="h-4 w-4" />}
                title="Price"
                value={`৳${slot.price}`}
              />
              <InfoCard
                icon={<Users className="h-4 w-4" />}
                title="Available Seats"
                value={`${seatsRemaining} Remaining`}
                highlight={seatsRemaining < 3}
              />
            </div>

            {/* Notes Section */}
            <div className="mt-6 border-t border-slate-100 pt-6">
              <label htmlFor="notes" className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-900">
                <FileText className="h-4 w-4 text-slate-500" /> Session Notes for Tutor
              </label>
              <textarea
                id="notes"
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Mention specific topics, homework questions, or exam prep you'd like to focus on..."
                className="w-full rounded-xl border border-slate-200 p-3.5 text-sm text-slate-800 placeholder-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>
        </div>

        {/* Sidebar Summary (4 Cols) */}
        <div className="lg:col-span-5 xl:col-span-4">
          <div className="sticky top-6 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 text-white shadow-xl">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-white/10 p-2.5 backdrop-blur-md">
                  <CheckCircle2 className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-bold">Booking Summary</h2>
                  <p className="text-xs text-blue-100">Review before final payment</p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-4 text-sm">
              <SummaryRow title="Subject" value={slot.tutor?.category?.name} />
              <SummaryRow title="Tutor" value={slot.tutor?.user?.name} />
              <SummaryRow title="Schedule" value={slot.daysOfWeek} />
              <SummaryRow title="Time Slot" value={`${slot.startTime} - ${slot.endTime}`} />
              <SummaryRow title="Format" value={slot.sessionType} />

              <div className="my-4 border-t border-slate-800 pt-4">
                <div className="flex justify-between items-baseline">
                  <span className="text-slate-400">Total Investment</span>
                  <span className="text-2xl font-black text-white">৳{slot.price}</span>
                </div>
              </div>

              <button
                onClick={handleBooking}
                disabled={loading}
                className="group relative flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3.5 text-sm font-semibold text-white transition-all hover:bg-blue-500 active:scale-[0.99] disabled:opacity-50"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Processing...
                  </span>
                ) : (
                  <>
                    Confirm Booking
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>

              <div className="mt-4 rounded-xl bg-slate-800/50 p-3 text-xs text-slate-400 flex items-start gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Immediate confirmation sent to tutor once finalized.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Reusable Sub-components
function InfoCard({
  icon,
  title,
  value,
  highlight = false,
}: {
  icon: React.ReactNode;
  title: string;
  value: string | number;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
      <div className="rounded-lg bg-blue-50 p-2 text-blue-600 shrink-0">{icon}</div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-slate-500">{title}</p>
        <p
          className={`mt-0.5 truncate text-sm font-bold ${
            highlight ? "text-amber-600" : "text-slate-900"
          }`}
        >
          {value || "N/A"}
        </p>
      </div>
    </div>
  );
}

function SummaryRow({ title, value }: { title: string; value?: string | number }) {
  return (
    <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 last:border-b-0">
      <span className="text-slate-400">{title}</span>
      <span className="font-semibold text-slate-100">{value || "N/A"}</span>
    </div>
  );
}