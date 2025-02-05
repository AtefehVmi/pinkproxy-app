import Button from "@/components/Button";
import DownloadIcon from "public/icons/download-fill.svg";
import CopyIcon from "public/icons/checkbox-multiple-blank-fill.svg";

const ExpandedRows = () => {
  return (
    <div className="">
      <div className="bg-borderColor h-px mt-[22px]"></div>

      <div className="mt-[22px] flex flex-col gap-3">
        <p className="text-sm leading-none font-medium text-grey">
          Protocol type
        </p>
        <div className="w-full flex gap-2.5">
          <Button className="w-1/2">HTTP / HTTPS</Button>
          <Button variant="ghost" className="w-1/2">
            SOCKS5
          </Button>
        </div>
      </div>

      <div className="mt-[22px] rounded border border-borderColor px-4 py-3">
        <p className="text-base text-grey font-medium">
          host:digi:exmaple:proxy
        </p>
      </div>

      <div className="flex justify-between mt-[22px]">
        <div className="flex gap-3.5">
          <Button variant="tertiary" Icon={DownloadIcon}>
            Download
          </Button>
          <Button variant="tertiary" Icon={CopyIcon}>
            Copy
          </Button>
        </div>
        <div className="flex gap-3.5">
          <Button>Auto renewal</Button>
          <Button>Extend order</Button>
        </div>
      </div>
    </div>
  );
};
export default ExpandedRows;
