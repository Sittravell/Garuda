import { Redirect, Stack, useRouter, useSegments } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { PrivacyProvider } from '../src/context/PrivacyContext';
import { SessionProvider, useSession } from '../src/ctx';
import { QueryProvider } from '../src/providers/QueryProvider';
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
        return <Redirect href="/(tabs)" />;
    }

    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(tabs)" />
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
        <GestureHandlerRootView style={{ flex: 1 }}>
            <ThemeProvider>
                <QueryProvider>
                    <SessionProvider>
                        <PrivacyProvider>
                            <RootLayoutNav />
                        </PrivacyProvider>
                    </SessionProvider>
                </QueryProvider>
            </ThemeProvider>
        </GestureHandlerRootView>
    );
}
