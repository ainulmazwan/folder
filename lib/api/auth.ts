import axios from "axios";

interface SignUpData {
  name: string;
  email: string;
  password: string;
}

export async function signup(data: SignUpData) {
  try {
    const response = await axios.post("/api/auth/signup", data);
    return response.data;
  } catch (error: any) {
    const message =
      error &&
      error.response &&
      error.response.data &&
      error.response.data.error
        ? error.response.data.error
        : "Unable to sign up";
    throw new Error(message);
  }
}

interface LoginData {
  email: string;
  password: string;
}

export async function login(data: LoginData) {
  try {
    const response = await axios.post("/api/auth/login", data);
    return response.data;
  } catch (error: any) {
    const message =
      error &&
      error.response &&
      error.response.data &&
      error.response.data.error
        ? error.response.data.error
        : "Unable to login";
    throw new Error(message);
  }
}
