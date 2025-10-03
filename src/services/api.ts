import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'

export const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  name: string
  email: string
  password: string
}

export interface AuthResponse {
  success: boolean
  message: string
  data: {
    user: {
      id: string
      name: string
      email: string
      bio?: string
      createdAt: string
      updatedAt: string
    }
    token: string
  }
}

export interface ApiError {
  message: string
  errors?: { [key: string]: string[] }
}

export const authService = {
  async login(data: LoginRequest): Promise<AuthResponse> {
    const response = await api.post('/auth/login', data)
    return response.data
  },

  async register(data: RegisterRequest): Promise<AuthResponse> {
    const response = await api.post('/auth/register', data)
    return response.data
  },

  async verifyToken(): Promise<AuthResponse> {
    const response = await api.get('/auth/me')
    return response.data
  },

  async logout(): Promise<void> {
    try {
      await api.post('/auth/logout')
    } catch {
      // Ignorar erros de logout - não é crítico
    }
  }
}

export interface UserProfile {
  id: string
  name: string
  email: string
  bio?: string
  createdAt: string
  updatedAt: string
}

export interface ProfileResponse {
  success: boolean
  message: string
  data: {
    user: UserProfile
  }
}

export interface UpdateProfileRequest {
  name?: string
  bio?: string
}

export interface UpdateProfileResponse {
  success: boolean
  message: string
  data: {
    user: UserProfile
  }
}

export const userService = {
  async getProfile(): Promise<ProfileResponse> {
    const response = await api.get('/user/profile')
    return response.data
  },

  async updateProfile(data: UpdateProfileRequest): Promise<UpdateProfileResponse> {
    const response = await api.put('/user/profile', data)
    return response.data
  }
}

export interface Post {
  id: string
  content: string
  createdAt: string
  updatedAt: string
  userId: string
  user: {
    id: string
    name: string
    email: string
  }
}

export interface PostsResponse {
  success: boolean
  message: string
  data: Post[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export interface CreatePostRequest {
  content: string
}

export interface CreatePostResponse {
  success: boolean
  message: string
  data: {
    post: {
      id: string
      content: string
      createdAt: string
      updatedAt: string
      userId: string
    }
  }
}

export const postService = {
  async getPosts(page: number = 1, limit: number = 10): Promise<PostsResponse> {
    const response = await api.get(`/posts?page=${page}&limit=${limit}`)
    return response.data
  },

  async createPost(data: CreatePostRequest): Promise<CreatePostResponse> {
    const response = await api.post('/posts', data)
    return response.data
  },

  async updatePost(id: string, data: CreatePostRequest): Promise<CreatePostResponse> {
    const response = await api.put(`/posts/${id}`, data)
    return response.data
  },

  async deletePost(id: string): Promise<void> {
    await api.delete(`/posts/${id}`)
  }
}
