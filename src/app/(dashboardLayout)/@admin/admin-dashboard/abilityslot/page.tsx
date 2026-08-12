import { userService } from "@/services/user.service";

import AvailabilityPage from "@/components/abilitylist";



export default async function ProfilePage() {
  const session = await userService.getSession();
  return (
    <div className="space-y-6 p-6">
    
      <AvailabilityPage/>
      
     

    </div>
  );
}