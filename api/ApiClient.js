const { request } = require('@playwright/test');

class ApiClient {
    constructor(baseURL) {
        try {
            this.baseURL = new URL(baseURL).origin;
        } catch (e) {
            this.baseURL = baseURL.split('/#')[0].replace(/\/+$/, "");
        }
        this.context = null;
        this.authToken = '';
    }

    async init() {
        this.context = await request.newContext({
            baseURL: this.baseURL,
            ignoreHTTPSErrors: true,
            extraHTTPHeaders: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Connection': 'keep-alive',
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            },
        });
    }

    setAuthToken(token) {
        this.authToken = token;
    }

    getHeaders() {
        const headers = {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'X-Requested-With': 'XMLHttpRequest',
            'Accept-Language': 'en-US,en;q=0.9'
        };

        if (this.authToken) {
            headers['Authorization'] = `Bearer ${this.authToken}`;
            headers['X-Authorization'] = this.authToken;
            headers['X-IQ-Session-ID'] = this.authToken;
            headers['X-Auth-Token'] = this.authToken;
        }

        return headers;
    }

    async post(endpoint, data) {
        if (!this.context) await this.init();

        const startTime = Date.now();
        try {
            const response = await this.context.post(endpoint, {
                headers: this.getHeaders(),
                data,
                failOnStatusCode: false
            });

            const responseTime = Date.now() - startTime;
            const body = await response.json().catch(() => ({}));
            const status = response.status();

            return {
                status,
                body,
                responseTime,
                response,
            };
        } catch (error) {
            console.error(`Error on POST ${endpoint}: ${error.message}`);
            throw error;
        }
    }

    async get(endpoint) {
        if (!this.context) await this.init();

        const startTime = Date.now();
        try {
            const response = await this.context.get(endpoint, {
                headers: this.getHeaders(),
                failOnStatusCode: false
            });

            const responseTime = Date.now() - startTime;
            const body = await response.json().catch(() => ({}));
            const status = response.status();

            return {
                status,
                body,
                responseTime,
                response,
            };
        } catch (error) {
            console.error(`Error on GET ${endpoint}: ${error.message}`);
            throw error;
        }
    }

    async dispose() {
        if (this.context) {
            await this.context.dispose();
        }
    }
}

module.exports = { ApiClient };
