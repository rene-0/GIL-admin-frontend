import axios, { AxiosError, AxiosRequestConfig } from "axios"

const API_BASE_URL = import.meta.env.VITE_BACKEND_URL + "/api" || ""

let onTokenRefresh: ((token: string) => void) | null = null
let onLogout: (() => void) | null = null

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
})

axiosInstance.interceptors.request.use(
  (config) => {
    const accessToken = localStorage.getItem("accessToken")
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean }

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      try {
        if (window.location.href.endsWith("/login")) {
          return Promise.reject(error)
        }
        // Attempt to refresh the token
        const refreshToken = localStorage.getItem("refreshToken")
        if (!refreshToken) {
          throw new Error("No refresh token available")
        }

        const refreshResponse = await axios.post(`${API_BASE_URL}/refresh-token`, { refreshToken })

        const { accessToken } = refreshResponse.data
        localStorage.setItem("accessToken", accessToken)

        // Call the callback to update context
        if (onTokenRefresh) {
          onTokenRefresh(accessToken)
        }

        // Retry the original request with the new token
        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${accessToken}`
        }
        return axiosInstance(originalRequest)
      } catch (refreshError) {
        // If refresh fails, clear tokens and redirect to login
        localStorage.removeItem("accessToken")
        localStorage.removeItem("refreshToken")

        // Call the logout callback to update context
        if (onLogout) {
          onLogout()
        }

        return Promise.reject(refreshError)
      }
    }

    // Default error handling for unhandled rejections not caught by caller
    const errorMessage = error.response?.data?.message || error.message || "An unexpected error occurred"

    console.log("HTTP Error:", {
      status: error.response?.status,
      message: errorMessage,
      url: error.config?.url,
    })

    if (onLogout) {
      onLogout()
    }

    return Promise.reject(error)
  },
)

export class AxiosHttpClient {
  static async request<T>(request: AxiosRequestConfig): Promise<T> {
    const response = await axiosInstance(request)

    return response.data
  }

  static setTokenRefreshCallback(callback: (token: string) => void): void {
    onTokenRefresh = callback
  }

  static setLogoutCallback(callback: () => void): void {
    onLogout = callback
  }
}
