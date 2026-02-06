import { act, renderHook, waitFor } from '@testing-library/react-native';
import { PayService } from '../../../api/pay';
import { useSetMainAccountMutation } from '../../../data/account/useSetMainAccountMutation';
import { createWrapper } from '../../../test-utils/wrapper';

jest.mock('../../../api/pay');

describe('useSetMainAccountMutation', () => {
    it('calls setMainAccount service successfully', async () => {
        const mockResponse = { message: 'Success' };
        (PayService.setMainAccount as jest.Mock).mockResolvedValue(mockResponse);

        const { result } = renderHook(() => useSetMainAccountMutation(), { wrapper: createWrapper() });

        await act(async () => {
            await result.current.mutateAsync(123);
        });

        expect(PayService.setMainAccount).toHaveBeenCalledWith(123);
        await waitFor(() => expect(result.current.isSuccess).toBe(true));
    });
});
