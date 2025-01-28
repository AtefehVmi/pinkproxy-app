import Cross from "public/icons/cross.svg";

const Hero = () => {
  return (
    <div className="bg-hero p-[10px] flex justify-between">
      <div className="py-[30px] px-5">
        <h4 className="text-sm leading-[14px] font-semibold text-primary">
          GET NEW PRODUCTS
        </h4>
        <h2 className="text-2xl leading-6 font-semibold text-deepRed mt-[14px]">
          DigiProxy Powers the Highest Quality Proxies
        </h2>
      </div>
      <Cross className="text-deepRed/30 cursor-pointer" />
    </div>
  );
};
export default Hero;
