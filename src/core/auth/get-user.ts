import api from "../../config/axios";
import type { ShopDashboard } from "../interfaces";

export const getShopUser = async (): Promise<ShopDashboard | undefined> => {
  try {
    const { data, status } = await api.get<ShopDashboard>(`/auth/get-user`);
    if (status === 200) return data;
  } catch (e) {
    console.error("Error fetching shop user:", e);
  }
  return undefined;
};
