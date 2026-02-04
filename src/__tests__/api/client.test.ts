

jest.mock('../../utils/token', () => ({
    getToken: jest.fn(() => Promise.resolve('test-token')),
}));

const OLD_ENV = process.env;

beforeEach(() => {
    jest.resetModules();
    process.env = { ...OLD_ENV };
    process.env.EXPO_PUBLIC_API_URL_AUTH = 'https://auth.test.com';
    process.env.EXPO_PUBLIC_API_URL_PAY = 'https://pay.test.com';
    process.env.EXPO_PUBLIC_API_KEY = 'api-key-123';
});

afterAll(() => {
    process.env = OLD_ENV;
});

describe('API Clients', () => {
    it('should have correct configuration', () => {
        jest.isolateModules(() => {
            const { authClient, payClient } = require('../../api/client');

            expect(authClient.defaults.baseURL).toBe('https://auth.test.com');
            expect(authClient.defaults.headers['X-API-KEY']).toBe('api-key-123');

            expect(payClient.defaults.baseURL).toBe('https://pay.test.com');
            expect(payClient.defaults.headers['X-API-KEY']).toBe('api-key-123');
        });
    });
});
