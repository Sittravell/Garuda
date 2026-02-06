import { zodResolver } from '@hookform/resolvers/zod';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { ActivityIndicator, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useCodeInput } from '../src/hooks/useCodeInput';
import useTheme from '../src/hooks/useTheme';
import { useVerify } from '../src/hooks/useVerify';
import { VerifyFormData, verifySchema } from '../src/schemas/verifySchema';

export default function VerifyScreen() {
    const { handleVerify, loading, error: serverError } = useVerify();
    const theme = useTheme();
    const params = useLocalSearchParams();
    const phone = typeof params.phone === 'string' ? params.phone : '';

    const { control, handleSubmit, setValue, formState: { errors } } = useForm<VerifyFormData>({
        resolver: zodResolver(verifySchema),
        defaultValues: {
            code: '',
        },
    });

    const { digits, inputRefs, handleDigitChange, handleKeyPress, code } = useCodeInput(6);

    useEffect(() => {
        setValue('code', code);
    }, [code, setValue]);

    const onVerify = async (data: VerifyFormData) => {
        await handleVerify(phone, data.code);
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.white }]}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                <Text style={{ color: theme.colors.primary }}>Back</Text>
            </TouchableOpacity>

            <View style={styles.codeContainer}>
                {digits.map((digit, index) => (
                    <TextInput
                        key={index}
                        ref={(ref) => { inputRefs.current[index] = ref; }}
                        style={[
                            styles.digitInput,
                            {
                                borderColor: errors.code ? theme.colors.error : (theme.colors.neutral50 || '#ccc'),
                                color: theme.colors.black
                            }
                        ]}
                        keyboardType="number-pad"
                        maxLength={1}
                        value={digit}
                        onChangeText={(text) => handleDigitChange(text, index)}
                        onKeyPress={(e) => handleKeyPress(e, index)}
                        placeholder="-"
                    />
                ))}
            </View>

            {errors.code && <Text style={{ color: theme.colors.error, marginBottom: 10 }}>{errors.code.message}</Text>}
            {serverError ? <Text style={{ color: theme.colors.error, marginBottom: 10 }}>{serverError}</Text> : null}

            <TouchableOpacity
                style={[styles.button, { backgroundColor: theme.colors.primary }]}
                onPress={handleSubmit(onVerify)}
                disabled={loading}>
                {loading ? (
                    <ActivityIndicator color={theme.colors.white} />
                ) : (
                    <Text style={{ color: theme.colors.white, fontWeight: 'bold' }}>Verify</Text>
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
    codeContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    digitInput: {
        width: 45,
        height: 50,
        borderWidth: 1,
        borderRadius: 8,
        textAlign: 'center',
        fontSize: 20,
        marginHorizontal: 2,
    },
    button: {
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
    },
});
