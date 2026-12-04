import { TbLoaderQuarter } from "react-icons/tb";

const buttons = ["7d", "30d", "1y", "All"];

export default function DashboardBar({ filter, setFilter, onDownload, downloading }) {
    return (
        <div className=" w-full h-[60px] flex items-center justify-between  px-4 border-[1px] rounded-[8px] border-[#E3DBDB]">
            <h1 className="text-[16px] font-medium leading-[20.4px] text-[#181818]">DashboardBar</h1>
            <div className="flex items-center justify-center gap-2">
  {buttons.map((label) => (
    <button
      key={label}
      onClick={() => setFilter(label)}
      className={`text-[14px] font-[400] leading-[20.4px]  bg-[#FBFBFB] border border-[#E3DBDB] rounded-[8px] px-3 py-2 ${
        filter === label ? "bg-[#FFFFFF] text-[#0151DA] border-[#0151DA] border-[1px]" : "text-[#181818]"
      }`}
    >
      {label}
    </button>

  ))}
  <button
    onClick={onDownload}
    disabled={downloading}
    className="text-[14px] font-[400] leading-[20.4px] text-[#ffffff] bg-black border border-[#E3DBDB] rounded-[24px] px-3 py-2 min-w-[132px] flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
  >
    {downloading ? <TbLoaderQuarter size={20} className="animate-spin" /> : "Download Report"}
  </button>
</div>
        </div>
    );
}
