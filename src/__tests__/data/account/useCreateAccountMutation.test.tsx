import { act, renderHook, waitFor } from '@testing-library/react-native';
import { PayService } from '../../../api/pay';
import { useCreateAccountMutation } from '../../../data/account/useCreateAccountMutation';
import { createWrapper } from '../../../test-utils/wrapper';

jest.mock('../../../api/pay');

describe('useCreateAccountMutation', () => {
    it('calls createAccount service successfully', async () => {
        const mockResponse = { id: 1, name: 'New Account', balance: '0.00' };
        (PayService.createAccount as jest.Mock).mockResolvedValue(mockResponse);

        const { result } = renderHook(() => useCreateAccountMutation(), { wrapper: createWrapper() });

        await act(async () => {
            await result.current.mutateAsync({ name: 'New Account', currency: 'USD' });
        });

        expect(PayService.createAccount).toHaveBeenCalledWith({ name: 'New Account', currency: 'USD' });
        await waitFor(() => expect(result.current.isSuccess).toBe(true));
    });
});
