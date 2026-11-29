import { useContext } from "react";
import { userContext } from "../context/userContext";

export default function UserMenu() {
  const { isLogin, logout } = useContext(userContext);

  if (!isLogin) return null;

  return (
    <div className="d-flex align-items-center gap-2 ms-lg-3">
      <span className="text-white small">{isLogin.name}</span>
      <button
        type="button"
        className="btn btn-outline-light btn-sm"
        onClick={logout}
      >
        Logout
      </button>
    </div>
  );
}
