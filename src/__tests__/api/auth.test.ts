import { AuthService } from '../../api/auth';
import { authClient } from '../../api/client';
import { ApiResponse, AuthResponse, LoginParams, RegisterParams, VerifyParams } from '../../api/types';

jest.mock('../../api/client', () => ({
    authClient: {
        post: jest.fn(),
        get: jest.fn(),
    },
}));

describe('AuthService', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('register', () => {
        it('should call /register with correct params and return data', async () => {
            const mockParams: RegisterParams = { name: 'Test User', phone: '1234567890', code: '111111' };
            const mockResponse: AuthResponse = {
                status: 'success',
                token: 'abc',
                user: {
                    id: 1,
                    name: 'Test User',
                    email: null,
                    phone_number: '1234567890',
                    email_verified_at: null,
                    phone_verified_at: null,
                    created_at: '2023-01-01',
                    updated_at: '2023-01-01'
                }
            };
            (authClient.post as jest.Mock).mockResolvedValue({ data: mockResponse });

            const result = await AuthService.register(mockParams);

            expect(authClient.post).toHaveBeenCalledWith('/register', mockParams);
            expect(result).toEqual(mockResponse);
        });
    });

    describe('login', () => {
        it('should call /login with correct params and return data', async () => {
            const mockParams: LoginParams = { phone: '1234567890' };
            const mockResponse: ApiResponse = { status: 'success', message: 'Code sent' };
            (authClient.post as jest.Mock).mockResolvedValue({ data: mockResponse });

            const result = await AuthService.login(mockParams);

            expect(authClient.post).toHaveBeenCalledWith('/login', mockParams);
            expect(result).toEqual(mockResponse);
        });
    });

    describe('verify', () => {
        it('should call /verify with correct params and return data', async () => {
            const mockParams: VerifyParams = { phone: '1234567890', code: '111111' };
            const mockResponse: AuthResponse = {
                status: 'success',
                token: 'abc',
                user: {
                    id: 1,
                    name: 'Test User',
                    email: null,
                    phone_number: '1234567890',
                    email_verified_at: null,
                    phone_verified_at: null,
                    created_at: '2023-01-01',
                    updated_at: '2023-01-01'
                }
            };
            (authClient.post as jest.Mock).mockResolvedValue({ data: mockResponse });

            const result = await AuthService.verify(mockParams);

            expect(authClient.post).toHaveBeenCalledWith('/verify', mockParams);
            expect(result).toEqual(mockResponse);
        });
    });

    describe('getUser', () => {
        it('should call /user and return data', async () => {
            const mockUser = {
                id: 1,
                name: 'Test User',
                email: null,
                phone_number: '1234567890',
                email_verified_at: null,
                phone_verified_at: null,
                created_at: '2023-01-01',
                updated_at: '2023-01-01'
            };
            (authClient.get as jest.Mock).mockResolvedValue({ data: mockUser });

            const result = await AuthService.getUser();

            expect(authClient.get).toHaveBeenCalledWith('/user');
            expect(result).toEqual(mockUser);
        });
    });
});
