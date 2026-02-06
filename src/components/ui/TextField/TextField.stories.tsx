import { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';
import { TextField } from './TextField';

const meta: Meta<typeof TextField> = {
    title: 'Components/TextField',
    component: TextField,
    argTypes: {
        leftIcon: {
            control: { type: 'select' },
            options: ['person-outline', 'mail-outline', 'lock-closed-outline', undefined],
        },
        rightIcon: {
            control: { type: 'select' },
            options: ['eye-outline', 'eye-off-outline', 'close-circle-outline', undefined],
        },
        error: { control: 'text' },
        placeholder: { control: 'text' },
        secureTextEntry: { control: 'boolean' },
    },
    args: {
        placeholder: 'Enter text here',
    },
    decorators: [
        (Story) => (
            <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
                <Story />
            </View>
        ),
    ],
};

export default meta;

type Story = StoryObj<typeof TextField>;

export const Default: Story = {
    args: {
        placeholder: 'Type something...',
        value: '',
    },
};

export const WithLeftIcon: Story = {
    args: {
        placeholder: 'Username',
        leftIcon: 'person-outline',
        value: 'John',
    },
};

export const WithRightIcon: Story = {
    args: {
        placeholder: 'Password',
        secureTextEntry: true,
        leftIcon: 'lock-closed-outline',
        rightIcon: 'eye-outline',
        value: 'password123',
    },
};

export const ErrorState: Story = {
    args: {
        placeholder: 'Email',
        leftIcon: 'mail-outline',
        value: 'invalid-email',
        error: 'Invalid email address',
    },
};
