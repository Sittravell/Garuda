import { PayService } from '@api';
import { useTransactions } from '@data';
import { renderHook, waitFor } from '@testing-library/react-native';
import { createWrapper } from '../../../test-utils/wrapper';

jest.mock('@api');

describe('useTransactions', () => {
    it('fetches transactions successfully', async () => {
        const mockResponse = { transactions: [{ id: 1, amount: '50' }] };
        (PayService.getTransactions as jest.Mock).mockResolvedValue(mockResponse);

        const params = { account_id: 1 };
        const { result } = renderHook(() => useTransactions(params), { wrapper: createWrapper() });

        await waitFor(() => expect(result.current.isSuccess).toBe(true));

        expect(PayService.getTransactions).toHaveBeenCalledWith(expect.objectContaining({ ...params, page: 1 }));
        expect(result.current.data).toEqual({
            pages: [mockResponse],
            pageParams: [1],
        });
    });

    it('fetches transactions with params', async () => {
        const mockResponse = { transactions: [] };
        (PayService.getTransactions as jest.Mock).mockResolvedValue(mockResponse);
        const params = { account_id: 1, per_page: 5 };

        const { result } = renderHook(() => useTransactions(params), { wrapper: createWrapper() });

        await waitFor(() => expect(result.current.isSuccess).toBe(true));

        expect(PayService.getTransactions).toHaveBeenCalledWith(expect.objectContaining({ ...params, page: 1 }));
        expect(result.current.data).toEqual({
            pages: [mockResponse],
            pageParams: [1],
        });
    });
});
