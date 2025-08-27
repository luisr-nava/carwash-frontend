import { isAxiosError } from "axios";
import api from "../../config/axios";

export async function getUser() {
  try {
    const { data } = await api.get(`/auth/get-user`);

    return data;
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.error);
    }
    throw error;
  }
}
