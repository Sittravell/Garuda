import { act, renderHook, waitFor } from '@testing-library/react-native';
import { PayService } from '../../../api/pay';
import { useRepeatTransactionMutation } from '../../../data/transaction/useRepeatTransactionMutation';
import { createWrapper } from '../../../test-utils/wrapper';

jest.mock('../../../api/pay');

describe('useRepeatTransactionMutation', () => {
    it('calls repeatTransaction service successfully', async () => {
        const mockResponse = { id: 2, amount: '50.00' };
        (PayService.repeatTransaction as jest.Mock).mockResolvedValue(mockResponse);

        const { result } = renderHook(() => useRepeatTransactionMutation(), { wrapper: createWrapper() });

        await act(async () => {
            await result.current.mutateAsync(123);
        });

        expect(PayService.repeatTransaction).toHaveBeenCalledWith(123);
        await waitFor(() => expect(result.current.isSuccess).toBe(true));
    });
});
