import Description from "@/modules/Plans/Description";
import Features from "@/modules/Plans/Features";

const RotatingResidential = () => {
  return (
    <div className="p-[30px]">
      <div className="grid grid-cols-2 gap-5">
        <Description />
        <Features />
      </div>
    </div>
  );
};
export default RotatingResidential;
