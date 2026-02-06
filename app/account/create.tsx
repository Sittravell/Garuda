import { Stack, router } from 'expo-router';
import React from 'react';
import { Controller } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';
import { Button } from '../../src/components/ui/Button/Button';
import { IconButton } from '../../src/components/ui/IconButton/IconButton';
import { TextField } from '../../src/components/ui/TextField/TextField';
import { Typography } from '../../src/components/ui/Typography/Typography';
import { useCreateAccountForm } from '../../src/hooks/useCreateAccountForm';
import useTheme from '../../src/hooks/useTheme';

export default function CreateAccountScreen() {
    const theme = useTheme();
    const { control, errors, isValid, isLoading, submit } = useCreateAccountForm();

    const handleBack = () => {
        router.back();
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.white }]}>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.header}>
                <IconButton
                    icon="chevron-back"
                    onPress={handleBack}
                    variant="ghost"
                    size={24}
                    style={{ marginLeft: -12 }}
                />
                <Typography variant="lg" bold style={styles.title}>
                    Create Account
                </Typography>
                <View style={{ width: 40 }} />
            </View>

            <View style={styles.content}>
                <Controller
                    control={control}
                    name="name"
                    render={({ field: { onChange, onBlur, value } }) => (
                        <TextField
                            label="Account Name"
                            placeholder="Enter account name"
                            error={errors.name?.message || errors.root?.message}
                            helperText="Only letters allowed, max 10 characters."
                            onBlur={onBlur}
                            onChangeText={onChange}
                            value={value}
                        />
                    )}
                />
            </View>

            <View style={styles.footer}>
                <Button
                    title="Create Account"
                    onPress={submit}
                    loading={isLoading}
                    disabled={!isValid || isLoading}
                    variant="rounded"
                    style={{ width: '100%' }}
                    testID="submit-button"
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
        paddingTop: 60,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 32,
    },
    title: {
        flex: 1,
        textAlign: 'center',
        marginRight: 28,
    },
    content: {
        flex: 1,
    },
    footer: {
        marginBottom: 20,
    }
});
