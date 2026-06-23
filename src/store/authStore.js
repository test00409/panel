import { create } from "zustand";

const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem("admin_user")) || null,
  token: localStorage.getItem("admin_token") || null,

  login: (data) => {
    localStorage.setItem("admin_token", data.token);
    localStorage.setItem("admin_user", JSON.stringify(data));

    set({
      token: data.token,
      user: data,
    });
  },

  logout: () => {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_user");

    set({
      token: null,
      user: null,
    });
  },
}));

export default useAuthStore;