import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { AuthUser, loginUserPayload } from "@/types/user"
import { loginUser, logoutUser } from "@/services/auth.services";
import axiosClient from "@/services/client";
import { AxiosError } from "axios";
import { error } from "console";
import { ApiError } from "@/lib/response/ApiError";

interface AuthState {
    user: AuthUser | null,
    isAuthenticated: boolean,
    loading: boolean,
    error: string | null
}

// interface LoginResponse {
//     statusCode: number,
//     data: AuthUser,
//     message: string,
//     status: boolean
// }

const initialState: AuthState = {
    user: null,
    isAuthenticated: false,
    loading: false,
    error: null
}

export const loginThunk = createAsyncThunk<
  AuthUser,
  loginUserPayload,
  { rejectValue: string }
>(
  "/auth/login",
  async (loginData, thunkAPI) => {
    try {
      const res = await loginUser(loginData);
      return res.data; // ✅ always return on success
    } catch (error) {
      // ✅ always reject on error
      return thunkAPI.rejectWithValue(
        (error as ApiError).message || "Login failed"
      );
    }
  }
);


// export const loginThunk = createAsyncThunk<AuthUser, loginUserPayload>("/auth/login", async (loginData, thunkAPI) => {
//     try {
//         const res = await loginUser(loginData)
//         return res.data
//     } catch (error) {
//         if (error instanceof AxiosError)
//             return thunkAPI.rejectWithValue(error.message || "Login failed")
//     }
// })

export const logoutThunk = createAsyncThunk("/auth/logout", async () => {
    const res = await logoutUser()
    return res.data
})

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(loginThunk.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginThunk.fulfilled, (state, action) => {
                state.user = action.payload;
                state.isAuthenticated = true;
                state.loading = false;
            })
            .addCase(loginThunk.rejected, (state, action) => {
                state.error = action.payload as string
            })
            // logout 
            .addCase(logoutThunk.fulfilled, (state) => {
                state.user = null;
                state.isAuthenticated = false;
            });
    }
})

export default authSlice.reducer;