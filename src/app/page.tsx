import  Blog7  from "@/components/blog7";
import { Feature } from "@/components/layout/Feature";
import { Hero7 } from "@/components/layout/hero7";
import { Navbar1 } from "@/components/layout/navbar1";
import { Services4 } from "@/components/layout/services4";
import { Teacher } from "@/components/layout/Teacher";

export default function Home() {
  return (
    <main className="w-full overflow-x-hidden bg-gray-200">
      {/* Hero Section */}
      <section className="relative min-h-screen bg-[url('/hero-img.png')] bg-cover bg-center bg-no-repeat">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Navbar1 />

          <div className="flex min-h-[calc(100vh-80px)] items-center">
            <Hero7 />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="container mx-auto px-4 py-12 sm:px-6 lg:px-8 lg:py-20 ">
        <Services4 />
      </section>

   
       {/*    Feature Section */}
         <section className="container mx-auto px-4  sm:px-6 lg:px-8  ">
        <Feature/>
      </section>

          {/*    Teacher Section */}
         <section className="container mx-auto px-4  sm:px-6 lg:px-8  ">
        <Teacher/>
      </section>

          {/*    Blog Section */}
         <section className="container mx-auto px-4  sm:px-6 lg:px-8  ">
       <Blog7/>
      </section>
    </main>
  );
}
