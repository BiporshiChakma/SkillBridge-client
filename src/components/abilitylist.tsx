

import { cookies } from "next/headers";
import Link from "next/link";

import { env } from "@/env";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default async function AvailabilityPage() {
  const cookieStore = await cookies();

  const res = await fetch(
    `${env.NEXT_PUBLIC_API_URL}/ability/my-slots`,
    {
      headers: {
        Cookie: cookieStore.toString(),
      },
      cache: "no-store",
    }
  );

  const result = await res.json();

  if (!res.ok) {
    return (
      <div className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-600">
        {result.message || "Failed to fetch slots"}
      </div>
    );
  }

  const slots = result.data;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          My Availability Slots
        </h1>

        <Link href="/tutor-dashboard/create-slot">
          <Button>Add Slot</Button>
        </Link>
      </div>

      <div className="rounded-xl border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Days</TableHead>
              <TableHead>Time</TableHead>
              <TableHead>Session</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Students</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">
                Action
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {slots.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8">
                  No Slots Available
                </TableCell>
              </TableRow>
            ) : (
              slots.map((slot: any) => {
                const remaining =
                  slot.maxStudents - slot.bookedStudents;

                return (
                  <TableRow key={slot.id}>
                    <TableCell>{slot.daysOfWeek}</TableCell>

                    <TableCell>
                      {slot.startTime} - {slot.endTime}
                    </TableCell>

                    <TableCell>
                      <Badge variant="outline">
                        {slot.sessionType}
                      </Badge>
                    </TableCell>

                    <TableCell>
                      ৳{slot.price}
                    </TableCell>

                    <TableCell>
                      {slot.bookedStudents}/{slot.maxStudents}
                      <br />
                      <span className="text-xs text-muted-foreground">
                        {remaining} seats left
                      </span>
                    </TableCell>

                    <TableCell>
                      <Badge
                        variant={
                          !slot.isActive
                            ? "secondary"
                            : remaining === 0
                            ? "destructive"
                            : "default"
                        }
                      >
                        {!slot.isActive
                          ? "Inactive"
                          : remaining === 0
                          ? "Full"
                          : "Available"}
                      </Badge>
                    </TableCell>

                    <TableCell className="text-right">
                      <Link
                        href={`/tutor-dashboard/update-slot/${slot.id}`}
                      >
                        <Button size="sm">
                          Edit
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}