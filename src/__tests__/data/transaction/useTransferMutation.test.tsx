import { act, renderHook, waitFor } from '@testing-library/react-native';
import { PayService } from '../../../api/pay';
import { useTransferMutation } from '../../../data/transaction/useTransferMutation';
import { createWrapper } from '../../../test-utils/wrapper';

jest.mock('../../../api/pay');

describe('useTransferMutation', () => {
    it('calls transfer service successfully', async () => {
        const mockResponse = { message: 'Transfer successful' };
        (PayService.transfer as jest.Mock).mockResolvedValue(mockResponse);

        const { result } = renderHook(() => useTransferMutation(), { wrapper: createWrapper() });

        await act(async () => {
            await result.current.mutateAsync({ amount: 50, recipient_phone: '1234567890' });
        });

        expect(PayService.transfer).toHaveBeenCalledWith({ amount: 50, recipient_phone: '1234567890' });
        await waitFor(() => expect(result.current.isSuccess).toBe(true));
    });
});
