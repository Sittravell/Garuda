import { renderHook, waitFor } from '@testing-library/react-native';
import { PayService } from '../../../api/pay';
import { useAccount } from '../../../data/account/useAccount';
import { createWrapper } from '../../../test-utils/wrapper';

jest.mock('../../../api/pay');

describe('useAccount', () => {
    it('fetches account successfully', async () => {
        const mockResponse = { id: 1, name: 'My Account', balance: '1000' };
        (PayService.getAccount as jest.Mock).mockResolvedValue(mockResponse);

        const { result } = renderHook(() => useAccount(1), { wrapper: createWrapper() });

        await waitFor(() => expect(result.current.isSuccess).toBe(true));

        expect(PayService.getAccount).toHaveBeenCalledWith(1);
        expect(result.current.data).toEqual(mockResponse);
    });
});
