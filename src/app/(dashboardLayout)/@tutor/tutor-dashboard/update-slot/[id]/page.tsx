import { cookies } from "next/headers";
import { env } from "@/env";
import UpdateSlotForm from "../updateslot";


export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const cookieStore = await cookies();

  const res = await fetch(
    `${env.NEXT_PUBLIC_API_URL}/ability/${id}`,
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
      <div className="text-red-500">
        {result.message}
      </div>
    );
  }

  return (
    <UpdateSlotForm slot={result.data} />
  );
}