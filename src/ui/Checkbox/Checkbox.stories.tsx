import { Meta, StoryObj } from '@storybook/react-native';
import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { Checkbox } from './Checkbox';

const CheckboxWithState = (args: any) => {
    const [checked, setChecked] = useState(args.value || false);
    return (
        <View style={{ alignItems: 'center' }}>
            <Checkbox {...args} value={checked} onValueChange={setChecked} />
            <Text style={{ marginTop: 10 }}>Value: {checked ? 'True' : 'False'}</Text>
        </View>
    );
};

const meta: Meta<typeof Checkbox> = {
    title: 'Components/Checkbox',
    component: Checkbox,
    argTypes: {
        variant: {
            control: { type: 'select' },
            options: ['round', 'square'],
        },
        size: { control: { type: 'number', min: 16, max: 48, step: 4 } },
        disabled: { control: 'boolean' },
    },
    args: {
        value: false,
        variant: 'square',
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

type Story = StoryObj<typeof Checkbox>;

export const Square: Story = {
    render: (args) => <CheckboxWithState {...args} />,
    args: {
        variant: 'square',
    },
};

export const Round: Story = {
    render: (args) => <CheckboxWithState {...args} />,
    args: {
        variant: 'round',
    },
};

export const DisabledChecked: Story = {
    args: {
        value: true,
        disabled: true,
    },
};

export const Large: Story = {
    render: (args) => <CheckboxWithState {...args} />,
    args: {
        size: 32,
    },
};
