import { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';
import { IconButton } from './IconButton';

const meta: Meta<typeof IconButton> = {
    title: 'Components/IconButton',
    component: IconButton,
    argTypes: {
        icon: {
            control: { type: 'select' },
            options: ['chevron-back', 'close', 'checkmark', 'settings-outline'],
        },
        size: { control: { type: 'number', min: 16, max: 48, step: 4 } },
        color: { control: 'color' },
        backgroundColor: { control: 'color' },
        onPress: { action: 'pressed' },
    },
    args: {
        icon: 'chevron-back',
        size: 24,
    },
    decorators: [
        (Story) => (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
                <Story />
            </View>
        ),
    ],
};

export default meta;

type Story = StoryObj<typeof IconButton>;

export const Default: Story = {
    args: {
        icon: 'chevron-back',
    },
};

export const CustomColors: Story = {
    args: {
        icon: 'close',
        color: 'white',
        backgroundColor: '#FF3B30',
    },
};

export const Large: Story = {
    args: {
        icon: 'settings-outline',
        size: 32,
    },
};
