import { Outlet } from "react-router";
import { login_image } from "../assets/export";

// On laptops and desktops (lg and up) the whole page fits in the screen height:
// no page scroll, the picture shrinks to fit, and the form side scrolls only
// if the window is too short for it. On phones and tablets the form scrolls normally.
const AuthLayout = () => {
  return (
    <div className="grid min-h-screen w-full grid-cols-1 bg-white lg:h-screen lg:min-h-0 lg:grid-cols-2 lg:overflow-hidden">
      <div className="flex lg:min-h-0 lg:overflow-y-auto">
        <div className="m-auto flex w-full justify-center">
          <Outlet />
        </div>
      </div>
      <div className="relative hidden min-h-0 items-center justify-center overflow-hidden bg-gradient-to-br from-brand-50 via-white to-brand-100 p-6 lg:flex">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-200/40" />
        <div className="absolute -bottom-28 -left-16 h-80 w-80 rounded-full bg-brand-100/60" />
        <img src={login_image} alt="" className="relative max-h-full max-w-full object-contain" />
      </div>
    </div>
  );
};

export default AuthLayout;
