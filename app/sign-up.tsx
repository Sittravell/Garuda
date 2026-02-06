import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import React from 'react';
import { Controller, useForm } from 'react-hook-form';
import { ActivityIndicator, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useRegister } from '../src/hooks/useRegister';
import useTheme from '../src/hooks/useTheme';
import { RegisterFormData, registerSchema } from '../src/schemas/registerSchema';

export default function RegisterScreen() {
    const { handleRegister, loading, error: serverError } = useRegister();
    const theme = useTheme();
    const router = useRouter();

    const { control, handleSubmit, formState: { errors } } = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            name: '',
            phone: '',
        },
    });

    const onSubmit = async (data: RegisterFormData) => {
        await handleRegister(data.name, data.phone);
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.white }]}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                <Text style={{ color: theme.colors.primary }}>Back</Text>
            </TouchableOpacity>

            <Controller
                control={control}
                name="name"
                render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                        placeholder="Full Name"
                        value={value}
                        onBlur={onBlur}
                        onChangeText={onChange}
                        style={[styles.input, { borderColor: errors.name ? theme.colors.error : (theme.colors.neutral50 || '#ccc') }]}
                    />
                )}
            />
            {errors.name && <Text style={{ color: theme.colors.error, marginBottom: 10 }}>{errors.name.message}</Text>}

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
                    <Text style={{ color: theme.colors.white, fontWeight: 'bold' }}>Register</Text>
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
