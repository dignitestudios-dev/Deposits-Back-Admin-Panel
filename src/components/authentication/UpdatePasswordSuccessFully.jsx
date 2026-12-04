import React, { useEffect } from "react";
import useApp, { AppContext } from "../../context/AppContext";
import { PasswordChangeImage } from "../../assets/export";




const UpdatePasswordSuccessfully = () => {
  const { setUpdatePasswordSuccessfully, updatePasswordSuccessfully } =
    useApp(AppContext);

  useEffect(() => {
    if (updatePasswordSuccessfully) {
      const timer = setTimeout(() => {
        setUpdatePasswordSuccessfully(false);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [updatePasswordSuccessfully, setUpdatePasswordSuccessfully]);

  return (
    updatePasswordSuccessfully && (
      <div className="w-screen h-screen flex items-center justify-center fixed inset-0 z-50 bg-ink-900/40 px-4 backdrop-blur-[2px]">
        <div className="animate-rise-in rounded-2xl bg-white p-10 shadow-pop">
          <div className="flex items-center flex-col justify-center gap-y-4 h-full">
            <div className="flex flex-col gap-y-2 items-center">
            <h3 className="text-2xl font-semibold text-ink-900">Password Changed </h3>
            <p className="text-center text-sm text-ink-500">
              Your Password have successfully Changed
            </p>
              <img src={PasswordChangeImage} alt="PasswordChangeImage" />
             
            </div>
            
          </div>
        </div>
      </div>
    )
  );
};

export default UpdatePasswordSuccessfully;
