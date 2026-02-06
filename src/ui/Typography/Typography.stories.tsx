import { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';
import { Typography } from './Typography';

const meta: Meta<typeof Typography> = {
    title: 'Components/Typography',
    component: Typography,
    argTypes: {
        variant: {
            control: { type: 'select' },
            options: ['xxs', 'xs', 'sm', 'body', 'md', 'lg', 'xl', 'xxl'],
        },
        color: {
            control: { type: 'select' },
            options: ['primary', 'secondary', 'tertiary', 'black', 'white', 'error', 'success', 'warning', 'info'],
        },
        align: {
            control: { type: 'select' },
            options: ['auto', 'left', 'right', 'center', 'justify'],
        },
        bold: { control: 'boolean' },
    },
    args: {
        children: 'The quick brown fox jumps over the lazy dog',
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

type Story = StoryObj<typeof Typography>;

export const Body: Story = {
    args: {
        variant: 'body',
        children: 'This is body text (17sp)',
    },
};

export const Small: Story = {
    args: {
        variant: 'sm',
        children: 'This is small text (14sp)',
    },
};

export const ExtraSmall: Story = {
    args: {
        variant: 'xs',
        children: 'Extra small (12sp)',
    },
};

export const Medium: Story = {
    args: {
        variant: 'md',
        children: 'Medium Title (20sp)',
        bold: true,
    },
};

export const Large: Story = {
    args: {
        variant: 'xl',
        children: 'Large Title (28sp)',
        bold: true,
    },
};

export const ExtraLarge: Story = {
    args: {
        variant: 'xxl',
        children: 'Extra Large (32sp)',
        bold: true,
    },
};

export const Colored: Story = {
    args: {
        variant: 'body',
        color: 'primary',
        children: 'Primary Colored Text',
    },
};
