import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import React from 'react';
import { Controller, useForm } from 'react-hook-form';
import { ActivityIndicator, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useLogin } from '../src/hooks/useLogin';
import useTheme from '../src/hooks/useTheme';
import { LoginFormData, loginSchema } from '../src/schemas/loginSchema';

export default function LoginScreen() {
    const { handleLogin, loading, error: serverError } = useLogin();
    const theme = useTheme();
    const router = useRouter();

    const { control, handleSubmit, formState: { errors } } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            phone: '',
        },
    });

    const onSubmit = async (data: LoginFormData) => {
        await handleLogin(data.phone);
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.white }]}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                <Text style={{ color: theme.colors.primary }}>Back</Text>
            </TouchableOpacity>

            <Controller
                control={control}
                name="phone"
                render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                        placeholder="Phone Number"
                        value={value}
                        onBlur={onBlur}
                        onChangeText={onChange}
                        style={[styles.input, { borderColor: errors.phone ? theme.colors.error : (theme.colors.neutral50 || '#ccc') }]}
                        keyboardType="phone-pad"
                    />
                )}
            />
            {errors.phone && <Text style={{ color: theme.colors.error, marginBottom: 10 }}>{errors.phone.message}</Text>}

            {serverError ? <Text style={{ color: theme.colors.error, marginBottom: 10 }}>{serverError}</Text> : null}

            <TouchableOpacity
                style={[styles.button, { backgroundColor: theme.colors.primary }]}
                onPress={handleSubmit(onSubmit)}
                disabled={loading}>
                {loading ? (
                    <ActivityIndicator color={theme.colors.white} />
                ) : (
                    <Text style={{ color: theme.colors.white, fontWeight: 'bold' }}>Login</Text>
                )}
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
    },
    backButton: {
        position: 'absolute',
        top: 60,
        left: 20,
        zIndex: 1,
    },
    input: {
        borderWidth: 1,
        borderRadius: 8,
        padding: 15,
        marginBottom: 10,
    },
    button: {
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10,
    },
});
