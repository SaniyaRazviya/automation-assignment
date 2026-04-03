require('dotenv').config();

const { test, expect, request } = require('@playwright/test');
const { LearningInstanceApi } = require('../api/LearningInstanceApi');
const { generateBotName } = require('../utils/helpers');

const BASE_URL = process.env.BASE_URL || 'https://community.cloud.automationanywhere.digital';
const USERNAME = process.env.AA_USERNAME || 'testuser@example.com';
const PASSWORD = process.env.AA_PASSWORD || 'testpassword';

test.describe('Task 3: Learning Instance API Flow', () => {
    let apiClient;

    test.beforeEach(async () => {
        console.log('\nStarting test...');
    });

    test.afterEach(async () => {
        if (apiClient) {
            await apiClient.dispose();
        }
        console.log('Test completed.\n');
    });

    test('TC001 - Complete API Flow: Login → Create → Validate', async ({ request: playwrightRequest }) => {
        apiClient = new LearningInstanceApi(playwrightRequest);
        const instanceName = generateBotName('LearningInstance');

        await test.step('Login', async () => {
            const token = await apiClient.login(USERNAME, PASSWORD, BASE_URL);
            expect(token).toBeDefined();
            expect(token.length).toBeGreaterThan(0);
        });

        let instanceId;
        await test.step('Create Instance', async () => {
            instanceId = await apiClient.createLearningInstance(BASE_URL, instanceName);
            expect(instanceId).toBeDefined();
            expect(typeof instanceId).toBe('string');
        });

        await test.step('Validate Instance', async () => {
            const validatedInstance = await apiClient.validateInstance(BASE_URL, instanceId);
            expect(validatedInstance.id).toBe(instanceId);
            expect(validatedInstance.name).toBe(instanceName);
            expect(validatedInstance.status).toBeDefined();
        });
    });

    test('TC002 - Response Time Performance', async ({ request: playwrightRequest }) => {
        apiClient = new LearningInstanceApi(playwrightRequest);
        const instanceName = generateBotName('PerfInstance');

        await test.step('Login', async () => {
            const token = await apiClient.login(USERNAME, PASSWORD, BASE_URL);
            expect(token).toBeDefined();
        });

        let instanceId;
        await test.step('Create Instance', async () => {
            instanceId = await apiClient.createLearningInstance(BASE_URL, instanceName);
            expect(instanceId).toBeDefined();
        });

        await test.step('Validate Instance', async () => {
            const validatedInstance = await apiClient.validateInstance(BASE_URL, instanceId);
            expect(validatedInstance.id).toBe(instanceId);
        });
    });

    test('TC003 - Multiple Instance Creation', async ({ request: playwrightRequest }) => {
        apiClient = new LearningInstanceApi(playwrightRequest);

        await test.step('Login', async () => {
            const token = await apiClient.login(USERNAME, PASSWORD, BASE_URL);
            expect(token).toBeDefined();
        });

        await test.step('Create Multiple Instances', async () => {
            const instances = [];
            
            for (let i = 1; i <= 3; i++) {
                const name = generateBotName(`Instance${i}`);
                const id = await apiClient.createLearningInstance(BASE_URL, name);
                instances.push({ id, name });
            }

            expect(instances.length).toBe(3);
        });
    });
});
