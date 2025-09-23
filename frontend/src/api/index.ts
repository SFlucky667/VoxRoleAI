
import axios, { type AxiosInstance, type AxiosResponse, type InternalAxiosRequestConfig } from 'axios'

export interface BaseResponse<T> {
  code: number
  data: T
  msg: string
}

// 创建 Axios 实例
const instance: AxiosInstance = axios.create({
  baseURL: '/',
  timeout: 15000
})

// 请求拦截：附带 Token
instance.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem('token')
  if (token) {
    const headers: any = config.headers
    if (headers && typeof headers.set === 'function') {
      headers.set('Authorization', `Bearer ${token}`)
    } else if (headers) {
      headers['Authorization'] = `Bearer ${token}`
    }
  }
  return config
})

// 响应拦截：统一错误处理
instance.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: unknown) => Promise.reject(error)
)

export const useAxios = instance

export type baseResponse<T> = BaseResponse<T>


