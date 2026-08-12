


import Link from "next/link";
import {
  BookOpen,
  Eye,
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
import { Card } from "@/components/ui/card";

type BookingListProps = {
  bookings: any[];
};

export default function BookingList({
  bookings,
}: BookingListProps) {
  if (!bookings?.length) {
    return (
      <div className="flex h-80 flex-col items-center justify-center rounded-xl border">
        <BookOpen className="mb-4 h-14 w-14 text-muted-foreground" />

        <h2 className="text-2xl font-bold">
          No Bookings Found
        </h2>

        <p className="text-muted-foreground">
          Your booked sessions will appear here.
        </p>
      </div>
    );
  }

  return (
    <Card className="overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Tutor</TableHead>
            <TableHead>Subject</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Time</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">
              Action
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {bookings.map((booking) => (
            <TableRow
              key={booking.id}
              className="hover:bg-muted/50"
            >
              <TableCell>
                <div>
                  <p className="font-medium">
                    {booking.tutor?.name}
                  </p>

                  <p className="text-xs text-muted-foreground">
                    {booking.tutor?.email}
                  </p>
                </div>
              </TableCell>

              <TableCell>
                {booking.tutor?.tutorProfile
                  ?.category?.name || "-"}
              </TableCell>

              <TableCell>
                {new Date(
                  booking.sessionDate
                ).toLocaleDateString()}
              </TableCell>

              <TableCell>
                {booking.slot?.startTime} -{" "}
                {booking.slot?.endTime}
              </TableCell>

              <TableCell>
                <Badge
                  variant={
                    booking.status ===
                    "CONFIRMED"
                      ? "default"
                      : booking.status ===
                          "PENDING"
                        ? "secondary"
                        : "destructive"
                  }
                >
                  {booking.status}
                </Badge>
              </TableCell>

              <TableCell className="text-right">
                <Button
                  asChild
                  size="sm"
                  variant="outline"
                >
                  <Link
                    href={`/dashboard/booking-details/${booking.id}`}
                  >
                    <Eye className="mr-2 h-4 w-4" />
                    Details
                  </Link>
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}