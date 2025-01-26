import RotatingIcon from "public/icons/rotating-big.svg";
import Chevron from "public/icons/chevron-right.svg";

const Description = () => {
  return (
    <div className="flex flex-col gap-5 bg-white p-6 w-full">
      <div className="flex gap-[14px] items-center">
        <RotatingIcon />
        <h2 className="text-[22px] leading-[28.64px] font-medium">
          Rotating Residential pricing
        </h2>
      </div>

      <p className="text-sm leading-[19.6px] text-grey">
        DigiProxy’s rotating residential proxies are engineered for seamless
        performance across diverse use cases. Whether scaling web scraping
        projects, managing social media campaigns, or unlocking geo-restricted
        content, our proxies deliver unmatched precision and reliability.
      </p>

      <div className="flex items-center gap-[10px]">
        <p className="font-semibold text-sm leading-[19.6px] text-grey">
          Learn more
        </p>
        <Chevron />
      </div>
    </div>
  );
};
export default Description;
