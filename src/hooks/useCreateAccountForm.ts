import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { useForm } from 'react-hook-form';
import { useCreateAccountMutation } from '../data/account/useCreateAccountMutation';
import { CreateAccountFormData, createAccountSchema } from '../schemas/createAccountSchema';

export function useCreateAccountForm() {
    const mutation = useCreateAccountMutation();

    const {
        control,
        handleSubmit,
        formState: { errors, isValid },
        setError,
    } = useForm<CreateAccountFormData>({
        resolver: zodResolver(createAccountSchema),
        defaultValues: {
            name: '',
        },
        mode: 'onChange',
    });

    const onSubmit = (data: CreateAccountFormData) => {
        mutation.mutate(data, {
            onSuccess: (response) => {
                if (response.id) {
                    router.replace(`/account/${response.id}`);
                } else {
                    router.back();
                }
            },
            onError: (error) => {
                setError('root', { message: error.message || 'Failed to create account' });
            },
        });
    };

    return {
        control,
        errors,
        isValid,
        isLoading: mutation.isPending,
        submit: handleSubmit(onSubmit),
    };
}
