import API from "@/lib/axios";
import { IUser, ILoginResponse, ISignupResponse } from "../types/user";

export const signupUser = async (username: string, email: string, password: string): Promise<ISignupResponse> => {
  const response = await API.post("/signup", { username, email, password });
  return response.data;
};

export const loginUser = async (email: string, password: string): Promise<ILoginResponse> => {
  const response = await API.post("/login", { email, password });
  return response.data;
};

export const refreshAccessToken = async (): Promise<{ accessToken: string }> => {
  const response = await API.post("/refresh-token");
  return response.data;
};

export const logoutUser = async (): Promise<{ success: boolean; message: string }> => {
  const response = await API.post("/logout");
  return response.data;
};