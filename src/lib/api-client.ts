// API 客户端 - 处理网络请求错误

interface ApiError extends Error {
  status?: number
  statusText?: string
}

export class ApiClient {
  private static baseUrl = typeof window !== 'undefined' ? window.location.origin : ''

  static async request<T = any>(
    url: string, 
    options: RequestInit = {}
  ): Promise<T> {
    const fullUrl = url.startsWith('http') ? url : `${this.baseUrl}${url}`
    
    const defaultOptions: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    }

    // 移除 Content-Type 如果是 FormData
    if (options.body instanceof FormData) {
      delete (defaultOptions.headers as any)['Content-Type']
    }

    try {
      const response = await fetch(fullUrl, defaultOptions)
      
      if (!response.ok) {
        const error: ApiError = new Error(`HTTP ${response.status}: ${response.statusText}`)
        error.status = response.status
        error.statusText = response.statusText
        
        // 尝试获取错误详情
        try {
          const errorText = await response.text()
          if (errorText) {
            error.message = errorText
          }
        } catch {
          // 忽略解析错误
        }
        
        throw error
      }

      // 尝试解析 JSON
      try {
        return await response.json()
      } catch {
        // 如果不是 JSON，返回 text
        return await response.text() as any
      }
    } catch (error) {
      if (error instanceof TypeError && error.message.includes('fetch')) {
        // 网络错误
        throw new Error('网络连接失败，请检查网络连接')
      }
      throw error
    }
  }

  static async get<T = any>(url: string): Promise<T> {
    return this.request<T>(url, { method: 'GET' })
  }

  static async post<T = any>(url: string, data?: any): Promise<T> {
    const body = data instanceof FormData ? data : JSON.stringify(data)
    return this.request<T>(url, { method: 'POST', body })
  }

  static async put<T = any>(url: string, data?: any): Promise<T> {
    const body = data instanceof FormData ? data : JSON.stringify(data)
    return this.request<T>(url, { method: 'PUT', body })
  }

  static async delete<T = any>(url: string): Promise<T> {
    return this.request<T>(url, { method: 'DELETE' })
  }
}

// 认证相关 API
export const authApi = {
  async login(email: string, password: string) {
    return ApiClient.post('/api/auth/login', { email, password })
  },

  async register(displayName: string, email: string, password: string) {
    return ApiClient.post('/api/auth/register', { displayName, email, password })
  },

  async getCurrentUser() {
    return ApiClient.get('/api/auth/me')
  },

  async logout() {
    return ApiClient.post('/api/auth/logout')
  }
}

// 模块相关 API
export const moduleApi = {
  async validateModule(file: File) {
    const formData = new FormData()
    formData.append('file', file)
    return ApiClient.post('/api/modules/validate', formData)
  },

  async uploadModule(file: File, data: {
    changelog: string
    tags: string
    isPrerelease: boolean
  }) {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('changelog', data.changelog)
    formData.append('tags', data.tags)
    formData.append('isPrerelease', data.isPrerelease.toString())
    return ApiClient.post('/api/modules', formData)
  },

  async getModules(params?: {
    kind?: string
    search?: string
    page?: number
    limit?: number
  }) {
    const searchParams = new URLSearchParams()
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          searchParams.append(key, value.toString())
        }
      })
    }
    const query = searchParams.toString()
    return ApiClient.get(`/api/modules${query ? `?${query}` : ''}`)
  }
}

// 发布相关 API
export const releaseApi = {
  async getReleases(params?: { pageSize?: number }) {
    const searchParams = new URLSearchParams()
    if (params?.pageSize) {
      searchParams.append('pageSize', params.pageSize.toString())
    }
    const query = searchParams.toString()
    return ApiClient.get(`/api/releases${query ? `?${query}` : ''}`)
  },

  async getLatestRelease() {
    return ApiClient.get('/api/releases/latest')
  }
}