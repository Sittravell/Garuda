import { act, renderHook, waitFor } from '@testing-library/react-native';
import { PayService } from '../../../api/pay';
import { useSetUserCurrencyMutation } from '../../../data/currency/useSetUserCurrencyMutation';
import { createWrapper } from '../../../test-utils/wrapper';

jest.mock('../../../api/pay');

describe('useSetUserCurrencyMutation', () => {
    it('calls setUserCurrency service successfully', async () => {
        const mockResponse = { id: 1, name: 'User', currency: { code: 'USD', name: 'US Dollar', symbol: '$' } };
        (PayService.setUserCurrency as jest.Mock).mockResolvedValue(mockResponse);

        const { result } = renderHook(() => useSetUserCurrencyMutation(), { wrapper: createWrapper() });

        await act(async () => {
            await result.current.mutateAsync('USD');
        });

        expect(PayService.setUserCurrency).toHaveBeenCalledWith('USD');
        await waitFor(() => expect(result.current.isSuccess).toBe(true));
    });
});
