import ChangePassword from "@/components/changePass";
import ProfileCard from "@/components/profilecart";
import ProfileForm from "@/components/profileForm";
import TutorProfile from "@/components/tutorprofile";
import { userService } from "@/services/user.service";



export default async function ProfilePage() {
  const session = await userService.getSession();
  return (
    <div className="space-y-6 p-6">

      <ProfileCard/>

      {/* <ProfileForm/> */}
      <ProfileForm
      user={session.data.user}
    />

     <TutorProfile session={session.data} />
     

    </div>
  );
}