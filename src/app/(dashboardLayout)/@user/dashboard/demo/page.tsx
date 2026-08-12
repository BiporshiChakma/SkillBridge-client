import { userService } from "@/services/user.service";

export default async function Demo() {
  const session = await userService.getSession();

  return (
    <div>
      <h1>Session</h1>

      <pre>{JSON.stringify(session, null, 2)}</pre>
      {/* <pre>{JSON.stringify(session.user.name)}</pre> */}

       {/* <h1>{session.data.user.name}</h1>
    <p>{session.data.user.email}</p> */}
    </div>
  );
}