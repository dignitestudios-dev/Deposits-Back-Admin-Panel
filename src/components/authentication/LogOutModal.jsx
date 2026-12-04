import React from "react";
import useApp, { AppContext } from "../../context/AppContext";
// import { Checkbox } from "../../assets/export";
import { useNavigate } from "react-router";
import Cookies from "js-cookie";
const LogOutModal = () => {
  const { logOutModal,setLogOutModal ,hadleLogout } = useApp(AppContext);
  const navigate=useNavigate("");
  // const handleLogOut = () => {
  //   Cookies.remove("token");
  //   Cookies.remove("user");
  //   navigate("/auth/login");
  // }; 
  return (
    logOutModal && (
      <div className="w-screen h-screen flex items-center justify-center bg-[rgba(0,0,0,0.4)] fixed top-0 left-0 right-0 bottom-0 z-30 px-4">
        <div className="bg-[#fff] w-full max-w-[420px] rounded-2xl shadow-xl p-6">
          <div className="flex items-center flex-col justify-center gap-y-3">
            <div  className="flex flex-col gap-y-2 items-center" >
              {/* <img src={Checkbox} alt="" /> */}
              <h3 className="text-2xl text-[#181818]" >Log Out</h3>
            </div>
          <p className="text-center text-wrap text-[#565656]" >Are you sure you want to logout?</p>
          <div className="flex items-center justify-center gap-3 w-full mt-2" >
            <button onClick={()=>{
              setLogOutModal(!logOutModal)
            }} className="flex-1 py-2 rounded-full bg-white border border-[#E6E6E6] text-[#181818] font-medium">No</button>
            <button onClick={()=>{  
               setLogOutModal(!logOutModal)
               hadleLogout()                          
            }}  className="flex-1 py-2 rounded-full bg-[#F04438] text-white font-medium">Yes</button>
            
          </div>
          </div>
        </div>
      </div>
    )
  );
};

export default LogOutModal;
