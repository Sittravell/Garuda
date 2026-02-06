export interface User {
    id: number;
    name: string;
    email: string | null;
    phone_number: string;
    email_verified_at: string | null;
    phone_verified_at: string | null;
    created_at: string;
    updated_at: string;
}

export interface ApiResponse {
    status: 'success' | 'failed';
    message?: string;
}

export interface AuthResponse extends ApiResponse {
    token: string;
    user: User;
}

export interface AddFundsResponse extends ApiResponse {
    account: Account;
    conversion: {
        input_amount: number;
        input_currency: string;
        converted_amount_usd: number;
    }
}

export interface TransferResponse extends ApiResponse {
    transaction: Transaction;
    conversion: {
        input_amount: number;
        input_currency: string;
        converted_amount_usd: number;
    }
}

export interface RegisterParams {
    name: string;
    phone: string;
}

export interface LoginParams {
    phone: string;
}

export interface VerifyParams {
    phone: string;
    code: string;
}

export interface Account {
    id: number;
    user_id: number;
    name: string;
    balance: string;
    is_main: number;
    created_at: string;
    updated_at: string;
}

export interface Transaction {
    id: number;
    sender_account_id: number;
    recipient_account_id: number;
    amount: string;
    type: string;
    status: string;
    created_at: string;
    updated_at: string;
    direction: string;
    signed_amount: string;
    sender_name: string;
    sender_id: number;
    sender_account_name: string;
    recipient_name: string;
    recipient_id: number;
    recipient_account_name: string;
}

export interface Currency {
    id: number;
    code: string;
    name: string;
    symbol: string;
    created_at: string;
    updated_at: string;
}

export interface UserCurrency {
    id: number;
    user_id: number;
    currency_code: string;
    updated_at: string;
    created_at: string;
}

export interface Favorite {
    id: number;
    name: string;
    phone: string;
}

export interface CreateAccountParams {
    name: string;
}

export interface AddFundsParams {
    fund: number;
    account_id: number;
    currency: string;
}

export interface TransferParams {
    recipient_phone: string;
    account_id: number;
    amount: number;
    currency: string;
}

export interface BalanceResponse extends ApiResponse {
    total_balance: string;
}

export interface AccountResponse extends Account, ApiResponse { }

export interface AccountsResponse extends ApiResponse {
    accounts: Account[];
}

export interface TransactionResponse extends ApiResponse {
    transaction: Transaction;
}

export interface TransactionsResponse extends ApiResponse {
    data: Transaction[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    next_page_url: string | null;
    prev_page_url: string | null;
}

export interface CurrenciesResponse extends ApiResponse {
    currencies: Currency[];
}

export interface UserCurrencyResponse extends UserCurrency, ApiResponse { }

export interface FavoritesResponse extends ApiResponse {
    favorites: Favorite[];
}

export interface FavoriteResponse extends Favorite, ApiResponse { }

export interface GetTransactionsParams {
    account_id: number;
    per_page?: number;
    page?: number;
}
