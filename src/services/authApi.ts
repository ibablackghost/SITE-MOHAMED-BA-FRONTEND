import { msApi } from "@/lib/ms-api";

export const authApi = {
  register: msApi.register,
  login: msApi.login,
  logout: msApi.logout,
  forgotPassword: msApi.forgotPassword,
  me: msApi.me,
  updateMe: msApi.updateMe,
  changePassword: msApi.changePassword,
};
