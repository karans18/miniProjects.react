import ArrowText from "./ArrowText";
import HeroText from "./HeroText";

const LeftText = () => {
  return (
    <div className="h-full flex flex-col justify-between w-1/3">
      <HeroText />
      <ArrowText />
    </div>
  );
};

export default LeftText;
