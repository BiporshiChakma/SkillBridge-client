"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const user = {
  id: "lGnsoWBYwO3NFVFEURXnvU5jqI8pqUzS",
  name: "Biporshi Chakma2",
  email: "biporshi2@example.com",
  role: "STUDENT",
  status: "ACTIVE",
  phone: null,
  profileImage: null,
  createdAt: "2026-05-06T04:50:44.445Z",
};

export default function ProfileCard() {
  return (
    <div className="rounded-xl border bg-white p-6">

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-5">

          <Avatar className="h-20 w-20">
            <AvatarImage src={user.profileImage ?? ""} />
            <AvatarFallback>
              {user.name.charAt(0)}
            </AvatarFallback>
          </Avatar>

          <div>

            <h2 className="text-2xl font-bold">
              {user.name}
            </h2>

            <p className="text-muted-foreground">
              {user.email}
            </p>

            <div className="mt-3 flex gap-2">

              <Badge>{user.role}</Badge>

              <Badge variant="secondary">
                {user.status}
              </Badge>

            </div>

          </div>

        </div>

        <Button>Edit Profile</Button>

      </div>

    </div>
  );
}