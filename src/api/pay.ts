import { payClient } from './client';
import {
    AccountResponse, AccountsResponse,
    AddFundsParams, AddFundsResponse,
    ApiResponse,
    BalanceResponse,
    CreateAccountParams,
    CurrenciesResponse,
    FavoriteResponse,
    FavoritesResponse,
    GetTransactionsParams,
    TransactionResponse, TransactionsResponse,
    TransferParams, TransferResponse,
    UserCurrencyResponse
} from './types';

export const PayService = {
    getBalance: async (): Promise<BalanceResponse> => {
        const response = await payClient.get('/balance');
        return response.data;
    },

    createAccount: async (params: CreateAccountParams): Promise<AccountResponse> => {
        const response = await payClient.post('/account', params);
        return response.data;
    },

    getAccounts: async (): Promise<AccountsResponse> => {
        const response = await payClient.get('/accounts');
        console.log(response);
        return response.data;
    },

    getAccount: async (id: number): Promise<AccountResponse> => {
        const response = await payClient.get(`/account/${id}`);
        return response.data;
    },

    setMainAccount: async (accountId: number): Promise<ApiResponse> => {
        const response = await payClient.post('/account/main', { account_id: accountId });
        return response.data;
    },

    addFunds: async (params: AddFundsParams): Promise<AddFundsResponse> => {
        const response = await payClient.post('/funds/add', params);
        return response.data;
    },

    transfer: async (params: TransferParams): Promise<TransferResponse> => {
        const response = await payClient.post('/transfer', params);
        return response.data;
    },

    getTransactions: async (params: GetTransactionsParams): Promise<TransactionsResponse> => {
        const response = await payClient.get('/transactions', { params });
        return response.data;
    },

    getCurrencies: async (): Promise<CurrenciesResponse> => {
        const response = await payClient.get('/currencies');
        return response.data;
    },

    getUserCurrency: async (): Promise<UserCurrencyResponse> => {
        const response = await payClient.get('/user/currency');
        return response.data;
    },

    setUserCurrency: async (currencyCode: string): Promise<UserCurrencyResponse> => {
        const response = await payClient.post('/user/currency', { currency_code: currencyCode });
        return response.data;
    },

    repeatTransaction: async (id: number): Promise<TransactionResponse> => {
        const response = await payClient.post(`/transactions/${id}/repeat`);
        return response.data;
    },

    getFavorites: async (): Promise<FavoritesResponse> => {
        const response = await payClient.get('/favorites');
        return response.data;
    },

    addFavorite: async (phone: string): Promise<FavoriteResponse> => {
        const response = await payClient.post('/favorites', { phone_number: phone });
        return response.data;
    },

    removeFavorite: async (phone: string): Promise<ApiResponse> => {
        const response = await payClient.post('/favorites/remove', { phone_number: phone });
        return response.data;
    },
};
