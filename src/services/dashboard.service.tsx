import { userSatsResponse } from "@/types/user";
import axiosClient from "./client";

export const getUserStats = async (): Promise<userSatsResponse> => {
  const res = await axiosClient.get("/dashboard");
  return res.data;
};
