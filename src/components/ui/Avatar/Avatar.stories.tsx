import { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';
import { Avatar } from './Avatar';

const meta: Meta<typeof Avatar> = {
    title: 'Components/Avatar',
    component: Avatar,
    argTypes: {
        size: { control: { type: 'number', min: 30, max: 150, step: 10 } },
        placeholderIcon: {
            control: { type: 'select' },
            options: ['person', 'person-circle', 'camera'],
        },
    },
    args: {
        size: 50,
        placeholderIcon: 'person',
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

type Story = StoryObj<typeof Avatar>;

export const Default: Story = {
    args: {
        size: 50,
    },
};

export const WithImage: Story = {
    args: {
        size: 80,
        source: 'https://i.pravatar.cc/300',
    },
};

export const Large: Story = {
    args: {
        size: 100,
        source: 'https://i.pravatar.cc/300?img=5',
    },
};

export const PlaceholderCustom: Story = {
    args: {
        size: 60,
        placeholderIcon: 'camera',
    },
};
