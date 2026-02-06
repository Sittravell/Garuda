import { Meta, StoryObj } from '@storybook/react-native';
import React from 'react';
import { View } from 'react-native';
import { BottomNavigation } from './BottomNavigation';

const MockNavigationProps: any = {
    state: {
        index: 0,
        routes: [
            { key: 'home', name: 'index' },
            { key: 'transfer', name: 'transfer' },
            { key: 'me', name: 'me' },
        ],
    },
    descriptors: {
        'home': { options: { tabBarLabel: 'Home' } },
        'transfer': { options: { tabBarLabel: 'Transfer' } },
        'me': { options: { tabBarLabel: 'Me' } },
    },
    navigation: {
        emit: () => ({ defaultPrevented: false }),
        navigate: () => { },
    },
};

const meta: Meta<typeof BottomNavigation> = {
    title: 'Components/BottomNavigation',
    component: BottomNavigation,
    decorators: [
        (Story) => (
            <View style={{ flex: 1, backgroundColor: '#f0f0f0', justifyContent: 'flex-end' }}>
                <Story />
            </View>
        ),
    ],
};

export default meta;

type Story = StoryObj<typeof BottomNavigation>;

export const Default: Story = {
    args: MockNavigationProps,
};

export const TransferSelected: Story = {
    args: {
        ...MockNavigationProps,
        state: {
            ...MockNavigationProps.state,
            index: 1,
        },
    },
};
