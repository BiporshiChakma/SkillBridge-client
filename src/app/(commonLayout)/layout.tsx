
import { Navbar1 } from "@/components/layout/modules/homepage/navbar1";


export default function CommonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
    
      {children}
    </div>
  );
}