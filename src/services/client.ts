// import axios from "axios";

// const axiosClient = axios.create({
//     baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
//     withCredentials:true
// })

// export default axiosClient

// axiosClient.interceptors.response.use(
//   response => response,
//   error => {
//     const status = error.response ? error.response.status : null;

//     if (status === 401) {
//       // Handle unauthorized access
//       console.log("unauthorized access");
//     } else if (status === 404) {
//       // Handle not found errors
//     } else {
//       // Handle other errors
//     }

//     return Promise.reject(error);
//   }

// );

import axios from "axios";
import { refreshToken } from "./auth.services";
import { toast } from "sonner";

const axiosClient = axios.create({
    baseURL: "/api", // Next.js internal routes usually start with /api
    withCredentials: true
});

// IMPORTANT: Attach to axiosClient, NOT axios
axiosClient.interceptors.response.use(
    (response) => {
        // Return only the data for easier use in your components
        return response;
    },
    async (error) => {
        const status = error.response?.status;
        const apiError = error.response?.data; // This is your ApiError object

        if (status === 401) {
        // console.log(status,"status");
            console.log("🚨 Unauthorized! Redirecting to login...");
            // toast.error(apiError?.message || "Unauthorized! Please log in again.");
            const res = await refreshToken()
            toast.success("Token Refreshed Successfully!");
            console.log(res, "refresh tokr");
            return res;
        }

        else if (status === 404) {
            console.error("Resource not found:", apiError?.message);
            toast.error(apiError?.message || "Resource not found.");
        }
        if (status >= 500) {
            toast.error("Server error. Please try again later.");
        }
        // Return the full ApiError structure to your catch block
        
        return Promise.reject({
            apiError,
  message: apiError?.message || "Something went wrong",
  statusCode: status,
});
    }
);

export default axiosClient;