// "use client";
// import { userService } from "@/services/user.service";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";

// export default async function ProfileForm() {
//     const session = await userService.getSession();
//   return (
//     <div className="rounded-xl border bg-white p-6">

//       <h2 className="mb-6 text-xl font-semibold">
//         Personal Information
//       </h2>

//       <form className="grid grid-cols-1 gap-5 md:grid-cols-2">

//         <div>
//           <label>Name</label>

//           <Input defaultValue="{session.data.user.name}" />
//         </div>

//         <div>
//           <label>Phone</label>

//           <Input placeholder="{session.data.user.phone}" />
//         </div>

//         <div className="md:col-span-2">

//           <label>Email</label>

//           <Input
//             defaultValue="{session.data.user.email}"
//             disabled
//           />

//         </div>

//         <div>

//           <label>Role</label>

//           <Input
//             defaultValue="{session.data.user.role}"
//             disabled
//           />

//         </div>

//         <div>

//           <label>Status</label>

//           <Input
//             defaultValue="ACTIVE"
//             disabled
//           />

//         </div>

//         <div className="md:col-span-2">

//           <label>Joined</label>

//           <Input
//             defaultValue={new Date(
//               "2026-05-06T04:50:44.445Z"
//             ).toLocaleDateString()}
//             disabled
//           />

//         </div>

//         <Button className="w-40">
//           Save Changes
//         </Button>

//       </form>

//     </div>
//   );
// }




"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type ProfileFormProps = {
  user: {
    name: string;
    email: string;
    phone: string | null;
    role: string;
    status: string;
    createdAt: string;
  };
};   

export default function ProfileForm({ user }: ProfileFormProps) {
  return (
    <div className="rounded-xl border bg-white p-6">
      <h2 className="mb-6 text-xl font-semibold">
        Personal Information
      </h2>

      <form className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label>Name</label>
          <Input defaultValue={user.name} />
        </div>

        <div>
          <label>Phone</label>
          <Input defaultValue={user.phone ?? ""} />
        </div>

        <div className="md:col-span-2">
          <label>Email</label>
          <Input defaultValue={user.email} disabled />
        </div>

        <div>
          <label>Role</label>
          <Input defaultValue={user.role} disabled />
        </div>

        <div>
          <label>Status</label>
          <Input defaultValue={user.status} disabled />
        </div>

        <div className="md:col-span-2">
          <label>Joined</label>
          <Input
            defaultValue={new Date(user.createdAt).toLocaleDateString()}
            disabled
          />
        </div>

        <Button className="w-40">
          Save Changes
        </Button>
      </form>
    </div>
  );
}