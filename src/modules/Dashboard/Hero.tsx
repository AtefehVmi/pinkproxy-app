import DashboardImage from "public/dashboard-image.png";
import Image from "next/image";
import { getAnnouncements } from "@/services/Api";

const Hero = async () => {
  const data = await getAnnouncements();

  return (
    <div className="bg-hero dark:bg-dark-900 relative pt-2.5 px-2.5 flex flex-col md:flex-row justify-between">
      <div className="py-5 md:py-[30px] px-5">
        <h4 className="text-sm leading-none font-semibold text-primary">
          {data?.[0]?.title?.en}
        </h4>
        <h2 className="text-xl leading-6 font-semibold text-deepRed dark:text-dark-800 mt-3.5">
          {data?.[0]?.description?.en}
        </h2>
      </div>
      <Image
        src={DashboardImage}
        quality={100}
        priority
        alt="dashboard image"
      />
    </div>
  );
};
export default Hero;
