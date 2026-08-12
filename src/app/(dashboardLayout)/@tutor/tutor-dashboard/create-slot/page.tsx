"use client";

import { useForm } from "react-hook-form";
// import { availabilityService } from "@/services/availability.service";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { tutorService } from "@/services/tutor.service";
import { useRouter } from "next/navigation";


type FormData = {
  daysOfWeek: string;
  startTime: string;
  endTime: string;
  maxStudents: number;
  price: number;
  meetingLink: string;
  sessionType: "ONLINE" | "OFFLINE";
};

export default function CreateAvailabilityForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    try {
      const result = await tutorService.createSlot({
        ...data,
        maxStudents: Number(data.maxStudents),
        price: Number(data.price),
      });
     
     
      
      alert(result.message);
      reset();

    // router.push("/tutor-dashboard/ability-slot");
    // router.refresh(); // refresh the slot list
     router.replace("/tutor-dashboard/ability-slot");
    } catch (error: any) {
      alert(error.message);
    }
  };

  return (
    <div className="rounded-xl border bg-white p-6">
      <h2 className="mb-6 text-2xl font-semibold">
        Create Availability Slot
      </h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid gap-5 md:grid-cols-2"
      >
        <div>
          <label>Days</label>
          <Input
            placeholder="Sunday,Friday"
            {...register("daysOfWeek", {
              required: true,
            })}
          />
        </div>

        <div>
          <label>Session Type</label>

          <select
            {...register("sessionType")}
            className="w-full rounded-md border p-2"
          >
            <option value="ONLINE">ONLINE</option>
            <option value="OFFLINE">OFFLINE</option>
          </select>
        </div>

        <div>
          <label>Start Time</label>
          <Input
            type="time"
            {...register("startTime", {
              required: true,
            })}
          />
        </div>

        <div>
          <label>End Time</label>
          <Input
            type="time"
            {...register("endTime", {
              required: true,
            })}
          />
        </div>

        <div>
          <label>Maximum Students</label>
          <Input
            type="number"
            defaultValue={50}
            {...register("maxStudents")}
          />
        </div>

        <div>
          <label>Price (BDT)</label>
          <Input
            type="number"
            {...register("price", {
              required: true,
            })}
          />
        </div>

        <div className="md:col-span-2">
          <label>Meeting Link</label>
          <Input
            placeholder="https://meet.google.com/..."
            {...register("meetingLink")}
          />
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-48"
        >
          {isSubmitting ? "Creating..." : "Create Slot"}
        </Button>
      </form>
    </div>
  );
}