import { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
    title: 'Components/Button',
    component: Button,
    argTypes: {
        variant: {
            control: { type: 'select' },
            options: ['rounded', 'squared'],
        },
        color: {
            control: { type: 'select' },
            options: ['primary', 'secondary', 'error', 'success'],
        },
        loading: { control: 'boolean' },
        disabled: { control: 'boolean' },
        onPress: { action: 'pressed' },
    },
    args: {
        title: 'Continue',
        variant: 'rounded',
        color: 'primary',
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

type Story = StoryObj<typeof Button>;

export const Rounded: Story = {
    args: {
        title: 'Continue',
        variant: 'rounded',
    },
};

export const Squared: Story = {
    args: {
        title: 'Continue with Phone',
        variant: 'squared',
    },
};

export const Loading: Story = {
    args: {
        loading: true,
    },
};

export const Disabled: Story = {
    args: {
        disabled: true,
    },
};

export const Secondary: Story = {
    args: {
        color: 'secondary',
        title: 'Secondary Action',
    },
};
