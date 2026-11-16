import type { RootState } from "../../redux/store/store";
import { useDispatch, useSelector } from "react-redux";
import { IoMdLogIn, IoMdLogOut } from "react-icons/io";
import { axiosPrivate } from "../../api/axios";
import { removeCreds } from "../../redux/slices/authSlice";
import { notify } from "../../helper";
import { useLocation, useNavigate } from "react-router-dom";
import Logo from "./Logo";
import { IoSettingsSharp } from "react-icons/io5";

const NavigationBar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const user = useSelector((state: RootState) => state.auth);
  const isLogin = user?.username !== "";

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

  return (
    <div className="flex items-center justify-between w-full">
      {/* Left: Brand Logo */}
      <div onClick={() => navigate("/")} className="cursor-pointer">
        <Logo />
      </div>

      {/* Right: Profile section (avatar, username, settings & logout) */}
      <div className="flex items-center gap-1">
        {isLogin ? (
          <>

            {location.pathname !== "/settings" && (
              <div onClick={() => navigate("/settings")} className="cursor-pointer shadow-lg playfair-display flex items-center justify-center gap-[1px] bg-violet-600 text-[12px] p-1.5 hover:bg-violet-600/90 rounded-full">
                <span>
                  {user.username ? user.username.slice(0, 1).toUpperCase() : "U"}
                </span>
                <span>{user.username ? user.username.split(" ")[1].slice(0, 1).toUpperCase() : "U"}</span>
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
