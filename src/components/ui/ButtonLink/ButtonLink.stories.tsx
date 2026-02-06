import { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';
import { ButtonLink } from './ButtonLink';

const meta: Meta<typeof ButtonLink> = {
    title: 'Components/ButtonLink',
    component: ButtonLink,
    argTypes: {
        color: {
            control: { type: 'select' },
            options: ['primary', 'secondary', 'error', 'success', 'info', 'neutral100'],
        },
        loading: { control: 'boolean' },
        disabled: { control: 'boolean' },
        onPress: { action: 'pressed' },
    },
    args: {
        title: 'Add a Bank Account',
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

type Story = StoryObj<typeof ButtonLink>;

export const Default: Story = {
    args: {
        title: 'Add a Bank Account',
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
        title: 'Secondary Link',
    },
};
