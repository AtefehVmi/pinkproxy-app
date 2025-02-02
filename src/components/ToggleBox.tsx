const ToggleBox = () => {
  return (
    <>
      <label className="inline-flex items-center cursor-pointer">
        <input type="checkbox" value="" className="sr-only peer" />
        <div className="relative w-[46px] h-[22px] bg-tertiary peer-focus:outline-none rounded peer peer-checked:after:translate-x-6 rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-1 after:start-1 after:bg-white after:rounded-sm after:h-3.5 after:w-3.5 after:transition-all peer-checked:bg-primary"></div>
      </label>
    </>
  );
};

export default ToggleBox;
