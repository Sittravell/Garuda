import { renderHook, waitFor } from '@testing-library/react-native';
import { PayService } from '../../../api/pay';
import { useAccounts } from '../../../data/account/useAccounts';
import { createWrapper } from '../../../test-utils/wrapper';

jest.mock('../../../api/pay');

describe('useAccounts', () => {
    it('fetches accounts successfully', async () => {
        const mockAccounts = { accounts: [{ id: 1, name: 'Main Account', balance: '100.00' }] };
        (PayService.getAccounts as jest.Mock).mockResolvedValue(mockAccounts);

        const { result } = renderHook(() => useAccounts(), { wrapper: createWrapper() });

        await waitFor(() => expect(result.current.isSuccess).toBe(true));

        expect(result.current.data).toEqual(mockAccounts);
        expect(PayService.getAccounts).toHaveBeenCalledTimes(1);
    });
});
