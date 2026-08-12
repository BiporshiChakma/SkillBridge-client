"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ChangePassword() {
  return (
    <div className="rounded-xl border bg-white p-6">

      <h2 className="mb-6 text-xl font-semibold">
        Change Password
      </h2>

      <form className="grid gap-5 md:grid-cols-3">

        <div>
          <label>Current Password</label>

          <Input type="password" />
        </div>

        <div>
          <label>New Password</label>

          <Input type="password" />
        </div>

        <div>
          <label>Confirm Password</label>

          <Input type="password" />
        </div>

        <div className="md:col-span-3">

          <Button>
            Update Password
          </Button>

        </div>

      </form>

    </div>
  );
}