import { Outlet, Link } from "react-router-dom";
import useAuthStore from "../store/authStore";

export default function DashboardLayout() {
  const logout = useAuthStore(
    (state) => state.logout
  );

  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-white shadow">
        <div className="p-5 text-xl font-bold">
          PERFUMERY
        </div>

        <nav className="flex flex-col gap-3 p-4">
          <Link to="/">Dashboard</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/staff">Staff</Link>

          <button
            onClick={logout}
            className="text-left text-red-500"
          >
            Logout
          </button>
        </nav>
      </aside>

      <main className="flex-1 p-6 bg-[#F8F5F0]">
        <Outlet />
      </main>
    </div>
  );
}