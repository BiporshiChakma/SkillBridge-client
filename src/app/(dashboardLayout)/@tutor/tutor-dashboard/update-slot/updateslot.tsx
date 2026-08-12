"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

import { tutorService } from "@/services/tutor.service";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type SlotForm = {
  daysOfWeek: string;
  startTime: string;
  endTime: string;
  maxStudents: number;
  price: number;
  meetingLink: string;
  sessionType: "ONLINE" | "OFFLINE";
};

export default function UpdateSlotForm({
  slot,
}: {
  slot: any;
}) {
  const router = useRouter();

  const [sessionType, setSessionType] = useState<
    "ONLINE" | "OFFLINE"
  >("ONLINE");

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { isSubmitting },
  } = useForm<SlotForm>({
    defaultValues: {
      daysOfWeek: "",
      startTime: "",
      endTime: "",
      maxStudents: 50,
      price: 0,
      meetingLink: "",
      sessionType: "ONLINE",
    },
  });

  useEffect(() => {
    if (!slot) return;

    reset({
      daysOfWeek: slot.daysOfWeek,
      startTime: slot.startTime,
      endTime: slot.endTime,
      maxStudents: slot.maxStudents,
      price: Number(slot.price),
      meetingLink: slot.meetingLink || "",
      sessionType: slot.sessionType,
    });

    setSessionType(slot.sessionType);
  }, [slot, reset]);

  const onSubmit = async (data: SlotForm) => {
    try {
      data.sessionType = sessionType;

      await tutorService.updateSlot(slot.id, data);

      alert("Slot Updated Successfully");

      router.push("/tutor-dashboard/ability-slot");
      router.refresh();
    } catch (err: any) {
      alert(err.message);
    }
  };

  if (!slot) {
    return (
      <div className="text-center py-10">
        Loading...
      </div>
    );
  }

  return (
    <Card className="mx-auto max-w-3xl">
      <CardHeader>
        <CardTitle>
          Update Availability Slot
        </CardTitle>
      </CardHeader>

      <CardContent>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid md:grid-cols-2 gap-5"
        >
          <div>
            <label>Days</label>

            <Input
              {...register("daysOfWeek")}
            />
          </div>

          <div>
            <label>Max Students</label>

            <Input
              type="number"
              {...register("maxStudents", {
                valueAsNumber: true,
              })}
            />
          </div>

          <div>
            <label>Start Time</label>

            <Input
              type="time"
              {...register("startTime")}
            />
          </div>

          <div>
            <label>End Time</label>

            <Input
              type="time"
              {...register("endTime")}
            />
          </div>

          <div>
            <label>Price</label>

            <Input
              type="number"
              {...register("price", {
                valueAsNumber: true,
              })}
            />
          </div>

          <div>
            <label>Session Type</label>

            <Select
              value={sessionType}
              onValueChange={(value) => {
                setSessionType(
                  value as "ONLINE" | "OFFLINE"
                );

                setValue(
                  "sessionType",
                  value as "ONLINE" | "OFFLINE"
                );
              }}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="ONLINE">
                  ONLINE
                </SelectItem>

                <SelectItem value="OFFLINE">
                  OFFLINE
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="md:col-span-2">
            <label>Meeting Link</label>

            <Input
              {...register("meetingLink")}
            />
          </div>

          <div className="md:col-span-2">
            <Button
              type="submit"
              className="w-full"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Updating..."
                : "Update Slot"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}