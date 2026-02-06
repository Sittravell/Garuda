import { payClient } from '../../api/client';
import { PayService } from '../../api/pay';
import {
    Account,
    AccountResponse, AccountsResponse,
    AddFundsParams,
    AddFundsResponse,
    ApiResponse,
    BalanceResponse,
    CreateAccountParams,
    CurrenciesResponse,
    FavoriteResponse,
    FavoritesResponse,
    GetTransactionsParams,
    TransactionResponse, TransactionsResponse,
    TransferParams,
    TransferResponse,
    UserCurrencyResponse
} from '../../api/types';

jest.mock('../../api/client', () => ({
    payClient: {
        post: jest.fn(),
        get: jest.fn(),
    },
}));

describe('PayService', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('Accounts', () => {
        it('createAccount', async () => {
            const params: CreateAccountParams = { name: 'Main' };
            const response: AccountResponse = {
                status: 'success',
                id: 1,
                user_id: 1,
                name: 'Main',
                is_main: 1,
                balance: '0.00',
                created_at: '2023-01-01',
                updated_at: '2023-01-01'
            };
            (payClient.post as jest.Mock).mockResolvedValue({ data: response });

            const result = await PayService.createAccount(params);
            expect(payClient.post).toHaveBeenCalledWith('/account', params);
            expect(result).toEqual(response);
        });

        it('getAccounts', async () => {
            const accounts: Account[] = [{
                id: 1,
                user_id: 1,
                name: 'Main',
                is_main: 1,
                balance: '0.00',
                created_at: '2023-01-01',
                updated_at: '2023-01-01'
            }];
            const response: AccountsResponse = { status: 'success', accounts };
            (payClient.get as jest.Mock).mockResolvedValue({ data: response });

            const result = await PayService.getAccounts();
            expect(payClient.get).toHaveBeenCalledWith('/accounts');
            expect(result).toEqual(response);
        });

        it('getAccount', async () => {
            const response: AccountResponse = {
                status: 'success',
                id: 1,
                user_id: 1,
                name: 'Main',
                is_main: 1,
                balance: '0.00',
                created_at: '2023-01-01',
                updated_at: '2023-01-01'
            };
            (payClient.get as jest.Mock).mockResolvedValue({ data: response });

            const result = await PayService.getAccount(1);
            expect(payClient.get).toHaveBeenCalledWith('/account/1');
            expect(result).toEqual(response);
        });

        it('setMainAccount', async () => {
            const response: ApiResponse = { status: 'success' };
            (payClient.post as jest.Mock).mockResolvedValue({ data: response });

            const result = await PayService.setMainAccount(1);
            expect(payClient.post).toHaveBeenCalledWith('/account/main', { account_id: 1 });
            expect(result).toEqual(response);
        });
    });

    describe('Funds & Transfers', () => {
        it('addFunds', async () => {
            const params: AddFundsParams = { fund: 100, account_id: 1, currency: 'USD' };
            const response: AddFundsResponse = {
                status: 'success', message: 'Success',
                account: {
                    id: 1,
                    user_id: 1,
                    name: 'Main',
                    is_main: 1,
                    balance: '100.00',
                    created_at: '2023-01-01',
                    updated_at: '2023-01-01'
                },
                conversion: { input_amount: 100, input_currency: 'USD', converted_amount_usd: 100 }
            };
            (payClient.post as jest.Mock).mockResolvedValue({ data: response });

            const result = await PayService.addFunds(params);
            expect(payClient.post).toHaveBeenCalledWith('/funds/add', params);
            expect(result).toEqual(response);
        });

        it('transfer', async () => {
            const params: TransferParams = { recipient_phone: '123', account_id: 1, amount: 50, currency: 'USD' };
            const response: TransferResponse = {
                status: 'success', message: 'Success',
                transaction: {
                    id: 1,
                    amount: '50',
                    type: 'transfer',
                    status: 'completed',
                    sender_account_id: 1,
                    recipient_account_id: 2,
                    created_at: '2023-01-01',
                    updated_at: '2023-01-01',
                    direction: 'out',
                    signed_amount: '-50',
                    sender_name: 'John Doe',
                    sender_id: 1,
                    sender_account_name: 'Main Account',
                    recipient_name: 'Jane Smith',
                    recipient_id: 2,
                    recipient_account_name: 'Secondary Account'
                },
                conversion: { input_amount: 50, input_currency: 'USD', converted_amount_usd: 50 }
            };
            (payClient.post as jest.Mock).mockResolvedValue({ data: response });

            const result = await PayService.transfer(params);
            expect(payClient.post).toHaveBeenCalledWith('/transfer', params);
            expect(result).toEqual(response);
        });
    });

    describe('Balance', () => {
        it('getBalance', async () => {
            const response: BalanceResponse = { status: 'success', total_balance: '100.00' };
            (payClient.get as jest.Mock).mockResolvedValue({ data: response });

            const result = await PayService.getBalance();
            expect(payClient.get).toHaveBeenCalledWith('/balance');
            expect(result).toEqual(response);
        });
    });

    describe('Transactions', () => {
        it('getTransactions', async () => {
            const params: GetTransactionsParams = { account_id: 1 };
            const response: TransactionsResponse = {
                status: 'success',
                data: [],
                current_page: 1,
                last_page: 1,
                per_page: 20,
                total: 0,
                next_page_url: null,
                prev_page_url: null
            };
            (payClient.get as jest.Mock).mockResolvedValue({ data: response });

            const result = await PayService.getTransactions(params);
            expect(payClient.get).toHaveBeenCalledWith('/transactions', { params });
            expect(result).toEqual(response);
        });

        it('repeatTransaction', async () => {
            const response: TransactionResponse = {
                status: 'success',
                transaction: {
                    id: 1,
                    amount: '100',
                    type: 'transfer',
                    status: 'pending',
                    sender_account_id: 1,
                    recipient_account_id: 2,
                    created_at: '2023-01-01',
                    updated_at: '2023-01-01',
                    direction: 'in',
                    signed_amount: '+100',
                    sender_name: 'Jane Smith',
                    sender_id: 2,
                    sender_account_name: 'Secondary Account',
                    recipient_name: 'John Doe',
                    recipient_id: 1,
                    recipient_account_name: 'Main Account'
                }
            };
            (payClient.post as jest.Mock).mockResolvedValue({ data: response });
            await PayService.repeatTransaction(1);
            expect(payClient.post).toHaveBeenCalledWith('/transactions/1/repeat');
        });
    });

    describe('Misc', () => {
        it('getCurrencies', async () => {
            const response: CurrenciesResponse = {
                status: 'success',
                currencies: [{
                    id: 1,
                    code: 'USD',
                    name: 'US Dollar',
                    symbol: '$',
                    created_at: '2023-01-01',
                    updated_at: '2023-01-01'
                }]
            };
            (payClient.get as jest.Mock).mockResolvedValue({ data: response });
            await PayService.getCurrencies();
            expect(payClient.get).toHaveBeenCalledWith('/currencies');
        });

        it('getUserCurrency', async () => {
            const response: UserCurrencyResponse = {
                status: 'success',
                currency_code: 'USD',
                id: 1,
                user_id: 1,
                updated_at: '2023-01-01',
                created_at: '2023-01-01'
            };
            (payClient.get as jest.Mock).mockResolvedValue({ data: response });
            await PayService.getUserCurrency();
            expect(payClient.get).toHaveBeenCalledWith('/user/currency');
        });

        it('setUserCurrency', async () => {
            const response: UserCurrencyResponse = {
                status: 'success',
                currency_code: 'MYR',
                id: 1,
                user_id: 1,
                updated_at: '2023-01-01',
                created_at: '2023-01-01'
            };
            (payClient.post as jest.Mock).mockResolvedValue({ data: response });
            await PayService.setUserCurrency('MYR');
            expect(payClient.post).toHaveBeenCalledWith('/user/currency', { currency_code: 'MYR' });
        });

        it('favorites', async () => {
            const response: FavoritesResponse = { status: 'success', favorites: [] };
            (payClient.get as jest.Mock).mockResolvedValue({ data: response });
            await PayService.getFavorites();
            expect(payClient.get).toHaveBeenCalledWith('/favorites');

            const addResponse: FavoriteResponse = { status: 'success', id: 1, name: 'Test', phone: '123' };
            (payClient.post as jest.Mock).mockResolvedValue({ data: addResponse });
            await PayService.addFavorite('123');
            expect(payClient.post).toHaveBeenCalledWith('/favorites', { phone_number: '123' });

            const removeResponse: ApiResponse = { status: 'success' };
            (payClient.post as jest.Mock).mockResolvedValue({ data: removeResponse });
            await PayService.removeFavorite('123');
            expect(payClient.post).toHaveBeenCalledWith('/favorites/remove', { phone_number: '123' });
        });
    });
});
