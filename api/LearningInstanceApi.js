const { expect } = require('@playwright/test');
const { ApiClient } = require('./ApiClient');

class LearningInstanceApi {
    constructor(request) {
        this.request = request;
        this.client = undefined;
    }

    async login(username, password, baseUrl) {
        const apiDomain = new URL(baseUrl).origin;
        this.client = new ApiClient(apiDomain);
        await this.client.init();

        console.log('Authenticating...');
        const keyExchange = await this.client.post('/v1/authentication/publicKeyExchange', {});
        
        const response = await this.client.post('/v2/authentication', {
            username,
            password,
            forceLogin: true,
        });

        if (response.status !== 200) {
            throw new Error(`Login failed with status ${response.status}`);
        }

        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('token');
        
        this.client.setAuthToken(response.body.token);
        console.log('✓ Login successful');
        
        return response.body.token;
    }

    async createLearningInstance(baseUrl, name) {
        if (!this.client) {
            throw new Error('ApiClient not initialized.');
        }

        const payload = {
            name: name,
            description: "Automated API Instance",
            documentType: "INVOICES",
            language: "English",
            locale: "en-US",
            provider: "Automation Anywhere (Pre-trained)",
            generationType: "GEN_AI",
            trainingMode: "STAGING",
            status: "CREATED",
            attributes: []
        };

        console.log(`Creating instance: ${name}`);
        const response = await this.client.post('/v2/repository/learning-instances', payload);

        if (response.status !== 201) {
            const errorMsg = response.body?.message || 'Unknown error';
            console.error(`Creation failed: ${errorMsg}`);
            
            if (errorMsg.includes('Auth Config Token claim')) {
                throw new Error(`Permission denied: requires 'learning_console_ai' role`);
            }
            
            throw new Error(`Instance creation failed with status ${response.status}`);
        }

        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty('id');
        expect(response.body).toHaveProperty('name');
        expect(response.body).toHaveProperty('status');

        const instanceId = response.body.id;
        console.log(`✓ Instance created: ${instanceId}`);
        
        return instanceId;
    }

    async validateInstance(baseUrl, instanceId) {
        if (!this.client) {
            throw new Error('ApiClient not initialized.');
        }

        console.log(`Validating instance: ${instanceId}`);
        const response = await this.client.get(`/v2/repository/learning-instances/${instanceId}`);

        expect(response.status).toBe(200);
        
        const body = response.body;
        expect(body.id).toBe(instanceId);
        expect(body).toHaveProperty('id');
        expect(body).toHaveProperty('name');
        expect(body).toHaveProperty('status');
        expect(body).toHaveProperty('description');
        expect(body).toHaveProperty('documentType');
        expect(body).toHaveProperty('language');
        
        expect(body.status).toBeDefined();
        expect(body.name).toBeDefined();
        expect(body.id).toEqual(instanceId);

        console.log(`✓ Instance validated: ${body.id}`);
        
        return body;
    }

    async dispose() {
        if (this.client) {
            await this.client.dispose();
        }
    }
}

module.exports = { LearningInstanceApi };
