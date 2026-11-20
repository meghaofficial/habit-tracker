import type { RootState } from "../../redux/store/store";
import { useDispatch, useSelector } from "react-redux";
import { IoMdLogIn, IoMdLogOut } from "react-icons/io";
import { axiosPrivate } from "../../api/axios";
import { removeCreds } from "../../redux/slices/authSlice";
import { notify } from "../../helper";
import { useLocation, useNavigate } from "react-router-dom";
import Logo from "./Logo";
import { useEffect, useState } from "react";

const NavigationBar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const user = useSelector((state: RootState) => state.auth);
  const isLogin = user?.username !== "";
  const [subHeader, setSubHeader] = useState("Dashboard");

  const handleLogout = async () => {
    try {
      const res = await axiosPrivate.post("/logout");

      if (res?.data?.success) {
        dispatch(removeCreds());
        navigate("/login");
      }
    } catch (error) {
      console.error(error);
      notify.error("Logout failed. Please try again.");
    }
  };

  useEffect(() => {
    const path = location.pathname;
    if (path.includes("monthly-habit")) {
      setSubHeader("Dashboard");
      return;
    }
    if (path.includes("analysis")) {
      setSubHeader("Analysis");
      return;
    }
    if (path.includes("calendar")) {
      setSubHeader("Calendar");
      return;
    }
    if (path.includes("history")) {
      setSubHeader("History");
      return;
    }
    if (path.includes("roadmap")) {
      setSubHeader("Roadmap");
      return;
    }
  }, [location.pathname]);

  return (
    <div className="flex items-center justify-between w-full">
      {/* Left: Brand Logo */}
      <div className="flex items-end gap-3">
        <div onClick={() => navigate("/")} className="cursor-pointer">
          <Logo />
        </div>
        <p className="text-indigo-400 uppercase text-[11px] font-bold tracking-wider">
          <span>|</span> &nbsp;<span>{subHeader}</span>
        </p>
      </div>
      {/* Right: Profile section (avatar, username, settings & logout) */}
      <div className="flex items-center gap-1">
        {isLogin ? (
          <>
            {location.pathname !== "/settings" && (
              <div
                onClick={() => navigate("/settings")}
                className="cursor-pointer shadow-lg h-8 w-8 playfair-display flex items-center justify-center gap-px bg-violet-600 text-[12px] p-1.5 hover:bg-violet-600/90 rounded-full"
              >
                <span>
                  {user.username
                    ? user.username.slice(0, 1).toUpperCase()
                    : "U"}
                </span>
                <span>
                  {user.username
                    ? user.username.split(" ")[1].slice(0, 1).toUpperCase()
                    : "U"}
                </span>
              </div>
            )}

            {/* Logout button */}
            <button
              type="button"
              onClick={handleLogout}
              title="Logout"
              className="flex items-center gap-1.5 py-1.5 px-3 rounded-xl text-slate-400 hover:text-rose-400 transition cursor-pointer text-xs font-medium"
              aria-label="Logout"
            >
              <IoMdLogOut className="w-4 h-4" />
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => navigate("/login")}
            title="Login"
            className="flex items-center gap-1.5 py-1.5 px-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium shadow-md transition cursor-pointer"
          >
            <IoMdLogIn className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};

export default NavigationBar;
