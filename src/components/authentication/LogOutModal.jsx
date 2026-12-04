import React from "react";
import useApp, { AppContext } from "../../context/AppContext";
// import { Checkbox } from "../../assets/export";
import { useNavigate } from "react-router";
import Cookies from "js-cookie";
import { FiLogOut } from "react-icons/fi";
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
      <div className="w-screen h-screen flex items-center justify-center fixed inset-0 z-50 bg-ink-900/40 px-4 backdrop-blur-[2px]">
        <div className="w-full max-w-[400px] animate-rise-in rounded-2xl bg-white p-6 shadow-pop">
          <div className="flex items-center flex-col justify-center gap-y-3">
            <div  className="flex flex-col gap-y-2 items-center" >
              {/* <img src={Checkbox} alt="" /> */}
              <span className="mb-1 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-500"><FiLogOut size={22} /></span>
              <h3 className="text-xl font-semibold text-ink-900" >Log Out</h3>
            </div>
          <p className="text-center text-sm text-ink-500" >Are you sure you want to logout?</p>
          <div className="flex items-center justify-center gap-3 w-full mt-2" >
            <button onClick={()=>{
              setLogOutModal(!logOutModal)
            }} className="btn-secondary flex-1">No</button>
            <button onClick={()=>{  
               setLogOutModal(!logOutModal)
               hadleLogout()                          
            }}  className="btn-danger flex-1">Yes</button>
            
          </div>
          </div>
        </div>
      </div>
    )
  );
};

export default LogOutModal;
