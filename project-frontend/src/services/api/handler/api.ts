import { ApiResponse } from "@/models/dto/APIResponse.dto";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8888";

class ApiController {
    private baseUrl: string;

    constructor(baseUrl: string = API_BASE_URL) {
        this.baseUrl = baseUrl;
    }

    private getCsrfToken(): string | null {
        if (typeof document === 'undefined') {
            return null;
        }
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            let cookie = cookies[i].trim();
            if (cookie.startsWith('XSRF-TOKEN=')) {
                return cookie.substring('XSRF-TOKEN='.length, cookie.length);
            }
        }
        return null;
    }

    // --- MODIFIED ---
    // (แก้ไข private request method)
    private async request<T>(
        endpoint: string,
        options: RequestInit = {}
    ): Promise<ApiResponse<T>> {
        try {
            const url = `${this.baseUrl}${endpoint}`;

            // 1. สร้าง Headers object ใหม่ โดยรับค่า options.headers เดิมเข้ามา
            // นี่คือวิธีที่ถูกต้องในการ "normalize" HeadersInit ทุกรูปแบบ
            const headers = new Headers(options.headers);

            // 2. เพิ่ม/อัปเดต Authorization header
            const token = typeof window !== 'undefined' ? localStorage.getItem("authToken") : null;
            if (token) {
                headers.set("Authorization", `Bearer ${token}`);
            }

            // 3. เพิ่ม/อัปเดต CSRF Token (ถ้าจำเป็น)
            const method = options.method || 'GET';
            const csrfToken = this.getCsrfToken();
            const needsCsrf = !['GET', 'HEAD', 'OPTIONS'].includes(method.toUpperCase());

            if (needsCsrf && csrfToken) {
                headers.set('X-XSRF-TOKEN', csrfToken);
            }

            // 4. กำหนด headers ที่เราจัดการแล้ว กลับเข้าไปใน options
            options.headers = headers;
            
            options.credentials = 'include';
            const config: RequestInit = options;

            console.log("Request URL:", url, "Config:", config);
            const response = await fetch(url, config);
            const responseClone = response.clone();
            
            let data;
            try {
                data = await response.json();
            } 
            catch {
                const text = await responseClone.text();
                data = text;      
            }

            if (!response.ok) {
                const errorMessage = (data && data.message) ? data.message : (typeof data === 'string' ? data : 'An error occurred');
                return {
                    error: errorMessage,
                    status: response.status,
                };
            }

            return {
                data: data as T,
                status: response.status,
            };
        } catch (error) {
            return {
                error: error instanceof Error ? error.message : 'Network error',
                status: 500,
            };
        }
    }
    // --- END MODIFIED ---


    public async get<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
        return this.request<T>(endpoint, { 
            method: 'GET',
            ...options,
        });
    }

    // --- MODIFIED ---
    // (แก้ไข post method เพื่อใช้ Headers class ด้วย)
    public async post<T>(endpoint: string, body?: any, options: RequestInit = {}): Promise<ApiResponse<T>> {
        // 1. สร้าง Headers object จาก options ที่รับมา
        const headers = new Headers(options.headers);

        const requestOptions: RequestInit = {
            method: 'POST',
            ...options, // ส่งต่อ options อื่นๆ (เช่น cache, credentials)
            headers: headers, // ส่ง Headers object ที่สร้างใหม่
        };

        if (body instanceof FormData) {
            requestOptions.body = body;
            // *ห้าม* ตั้ง 'Content-Type' สำหรับ FormData
            // ถ้ามีอยู่ ให้ลบออก เพื่อให้ browser ตั้งค่า 'multipart/form-data' พร้อม boundary ให้เอง
            headers.delete('Content-Type');
        } else if (body) {
            // 2. ถ้าไม่ใช่ FormData, ให้ตั้ง 'Content-Type' เป็น json
            headers.set('Content-Type', 'application/json');
            requestOptions.body = JSON.stringify(body);
        }
        
        return this.request<T>(endpoint, requestOptions);
    }
    // --- END MODIFIED ---

    // --- MODIFIED ---
    // (แก้ไข put method เพื่อใช้ Headers class ด้วย)
    public async put<T>(endpoint: string, body?: any, options: RequestInit = {}): Promise<ApiResponse<T>> {
        const headers = new Headers(options.headers);

        const requestOptions: RequestInit = {
            method: 'PUT',
            ...options,
            headers: headers,
        };

        if (body instanceof FormData) {
            requestOptions.body = body;
            headers.delete('Content-Type');
        } else if (body) {
            headers.set('Content-Type', 'application/json');
            requestOptions.body = JSON.stringify(body);
        }
        
        return this.request<T>(endpoint, requestOptions);
    }
    // --- END MODIFIED ---

    public async delete<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
        return this.request<T>(endpoint, { 
            method: 'DELETE',
            ...options,
        });
    }
}

const API = new ApiController();

export default API;