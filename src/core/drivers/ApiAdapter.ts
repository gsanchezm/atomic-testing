import { env } from '@core/config/env';

export class ApiAdapter {
    private static instance: ApiAdapter;
    private headers: Record<string, string>;

    private constructor() {
        this.headers = {
            'Content-Type': 'application/json',
            'X-Country-Code': env.countryCode,
            'X-Language': env.language
        };
    }

    static getInstance(): ApiAdapter {
        if (!this.instance) {
            this.instance = new ApiAdapter();
        }
        return this.instance;
    }

    async get(endpoint: string, token?: string) {
        return this.request('GET', endpoint, undefined, token);
    }

    async post(endpoint: string, body: any, token?: string) {
        return this.request('POST', endpoint, body, token);
    }

    private async request(method: string, endpoint: string, body?: any, token?: string) {
        const url = `${env.apiBaseUrl}${endpoint}`;
        const headers = { ...this.headers };

        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        const response = await fetch(url, {
            method,
            headers,
            body: body ? JSON.stringify(body) : undefined
        });

        const data = await response.json().catch(() => ({}));

        return {
            status: response.status,
            data,
            headers: response.headers
        };
    }
}
