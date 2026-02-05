import { Redirect, Stack, useRouter, useSegments } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';
import { SessionProvider, useSession } from '../src/ctx';
import ThemeProvider from '../src/theme/ThemeContext';

let StorybookUIRoot: React.ComponentType | null = null;
if (process.env.STORYBOOK_ENABLED === 'true') {
    StorybookUIRoot = require('../.rnstorybook').default;
}

function RootLayoutNav() {
    const { session, isLoading } = useSession();
    const segments = useSegments();
    const router = useRouter();

    if (isLoading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    const inAuthScreen = ['onboarding', 'sign-in', 'sign-up', 'verify'].includes(segments[0] as string);

    if (!session && !inAuthScreen) {
        return <Redirect href="/onboarding" />;
    }

    if (session && inAuthScreen) {
        return <Redirect href="/" />;
    }

    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="onboarding" />
            <Stack.Screen name="sign-in" />
            <Stack.Screen name="sign-up" />
            <Stack.Screen name="verify" />
        </Stack>
    );
}

export default function RootLayout() {
    if (StorybookUIRoot) {
        return <StorybookUIRoot />;
    }

    return (
        <ThemeProvider>
            <SessionProvider>
                <RootLayoutNav />
            </SessionProvider>
        </ThemeProvider>
    );
}
