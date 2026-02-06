import { act, renderHook, waitFor } from '@testing-library/react-native';
import { PayService } from '../../../api/pay';
import { useAddFundsMutation } from '../../../data/account/useAddFundsMutation';
import { createWrapper } from '../../../test-utils/wrapper';

jest.mock('../../../api/pay');

describe('useAddFundsMutation', () => {
    it('calls addFunds service successfully', async () => {
        const mockResponse = { message: 'Funds added' };
        (PayService.addFunds as jest.Mock).mockResolvedValue(mockResponse);

        const { result } = renderHook(() => useAddFundsMutation(), { wrapper: createWrapper() });

        await act(async () => {
            await result.current.mutateAsync({ amount: 100, account_id: 1 });
        });

        expect(PayService.addFunds).toHaveBeenCalledWith({ amount: 100, account_id: 1 });
        await waitFor(() => expect(result.current.isSuccess).toBe(true));
    });
});
