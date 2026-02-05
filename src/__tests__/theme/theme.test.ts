import { moderateScale } from 'react-native-size-matters';
import theme from '../../theme/theme';

jest.mock('react-native-size-matters', () => ({
    moderateScale: jest.fn((size) => size),
}));

describe('Theme', () => {
    it('should have correct color palette', () => {
        expect(theme.colors.primary).toBe('#FF9B00');
        expect(theme.colors.secondary).toBe('#FFE100');
        expect(theme.colors.tertiary).toBe('#FFC900');
        expect(theme.colors.quaternary).toBe('#EBE389');

        expect(theme.colors.white).toBe('#fff');
        expect(theme.colors.black).toBe('#222');
    });

    it('should have scaled font sizes', () => {
        expect(theme.fontSizes.sm).toBeDefined();
        expect(theme.fontSizes.md).toBeDefined();
        expect(theme.fontSizes.lg).toBeDefined();
        expect(moderateScale).toHaveBeenCalled();
    });

    it('should have scaled spacing', () => {
        expect(theme.spacing.sm).toBeDefined();
        expect(theme.spacing.md).toBeDefined();
        expect(theme.spacing.lg).toBeDefined();
    });
});
