import { renderHook, waitFor } from '@testing-library/react-native';
import { PayService } from '../../../api/pay';
import { useTransactions } from '../../../data/transaction/useTransactions';
import { createWrapper } from '../../../test-utils/wrapper';

jest.mock('../../../api/pay');

describe('useTransactions', () => {
    it('fetches transactions successfully', async () => {
        const mockResponse = { transactions: [{ id: 1, amount: '50' }] };
        (PayService.getTransactions as jest.Mock).mockResolvedValue(mockResponse);

        const params = { account_id: 1 };
        const { result } = renderHook(() => useTransactions(params), { wrapper: createWrapper() });

        await waitFor(() => expect(result.current.isSuccess).toBe(true));

        expect(PayService.getTransactions).toHaveBeenCalledWith(params);
        expect(result.current.data).toEqual(mockResponse);
    });

    it('fetches transactions with params', async () => {
        const mockResponse = { transactions: [] };
        (PayService.getTransactions as jest.Mock).mockResolvedValue(mockResponse);
        const params = { account_id: 1, per_page: 5 };

        const { result } = renderHook(() => useTransactions(params), { wrapper: createWrapper() });

        await waitFor(() => expect(result.current.isSuccess).toBe(true));

        expect(PayService.getTransactions).toHaveBeenCalledWith(params);
        expect(result.current.data).toEqual(mockResponse);
    });
});
