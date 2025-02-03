import Button from "@/components/Button";
import Text from "@/components/Text";
import TextSmall from "@/components/TextSmall";
import ToggleBox from "@/components/ToggleBox";

const Notifications = () => {
  return (
    <div className="flex items-start justify-center bg-white max-w-880 mx-auto">
      <div className="flex flex-col w-full p-[30px]">
        <div className="flex items-center justify-between">
          <h2 className="text-lg leading-[18px] font-medium">
            Notifications settings
          </h2>

          <div className="flex items-center gap-10">
            <p className="text-sm leading-[14px] text-grey">Dashboard</p>
            <p className="text-sm leading-[14px] text-grey">Email</p>
          </div>
        </div>

        <div className="flex flex-col gap-[30px] mt-[30px]">
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-2">
              <TextSmall>News and updates</TextSmall>
              <Text>DigiProxy delivers versatile proxy solutions</Text>
            </div>
            <div className="flex items-center gap-[30px]">
              <ToggleBox />
              <ToggleBox />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-2">
              <TextSmall>News and updates</TextSmall>
              <Text>DigiProxy delivers versatile proxy solutions</Text>
            </div>
            <div className="flex items-center gap-[30px]">
              <ToggleBox />
              <ToggleBox />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-2">
              <TextSmall>News and updates</TextSmall>
              <Text>DigiProxy delivers versatile proxy solutions</Text>
            </div>
            <div className="flex items-center gap-[30px]">
              <ToggleBox />
              <ToggleBox />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-2">
              <TextSmall>News and updates</TextSmall>
              <Text>DigiProxy delivers versatile proxy solutions</Text>
            </div>
            <div className="flex items-center gap-[30px]">
              <ToggleBox />
              <ToggleBox />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-2">
              <TextSmall>News and updates</TextSmall>
              <Text>DigiProxy delivers versatile proxy solutions</Text>
            </div>
            <div className="flex items-center gap-[30px]">
              <ToggleBox />
              <ToggleBox />
            </div>
          </div>
        </div>

        <div className="mt-10 flex gap-[10px] w-1/3">
          <Button className="w-1/2">Save</Button>
          <Button variant="tertiary" className="w-1/2">
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Notifications;
