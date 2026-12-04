import { useLocation, useNavigate } from "react-router";
import { backArrow } from "../../../assets/export";

// Back bar for the tenant / landlord details pages.
// Goes back to the page the user came from (list, dashboard or block list).
// If the page was opened directly there is nothing to go back to, so it goes to `fallback`.
export default function BackBar({ label = "Users", title = "Users Details", fallback = "/dashboard" }) {
    const navigate = useNavigate();
    const location = useLocation();
    const goBack = () => {
      if (location.key !== "default") {
        navigate(-1);
      } else {
        navigate(fallback);
      }
    };
  return (
    <div className="flex items-center w-full h-[48px] bg-white rounded-[10px] border border-[#E4E4E4] px-4">
      {/* Left: Back arrow and breadcrumb */}
      <div  className="cursor-pointer flex items-center gap-2 min-w-[320px]">
        <img onClick={goBack} src={backArrow} alt="Back" className="text-[#181818] w-[28px] h-[16px]" />
        <span onClick={() => navigate(fallback)} className="text-[#8C8C8C] text-[14px] font-[400]">{label}</span>
        <span className="mx-1 text-[#8C8C8C]">/</span>
        <span className="text-[#181818] text-[14px] font-[500]">{title}</span>
      </div>
      {/* Dashed divider */}
      
    </div>
  );
}
