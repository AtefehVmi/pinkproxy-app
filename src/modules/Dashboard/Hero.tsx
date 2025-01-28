import Cross from "public/icons/cross.svg";
import DashboardImage from "public/dashboard-image.png";
import Image from "next/image";

const Hero = () => {
  return (
    <div className="bg-hero pt-[10px] px-[10px] flex justify-between">
      <div className="py-[30px] px-5">
        <h4 className="text-sm leading-[14px] font-semibold text-primary">
          GET NEW PRODUCTS
        </h4>
        <h2 className="text-2xl leading-6 font-semibold text-deepRed mt-[14px]">
          DigiProxy Powers the Highest Quality Proxies
        </h2>
      </div>
      <div className="flex">
        <Image
          src={DashboardImage}
          quality={100}
          priority
          alt="dashboard image"
        />
        <Cross className="text-deepRed/30 cursor-pointer" />
      </div>
    </div>
  );
};
export default Hero;
