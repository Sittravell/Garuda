import { Tabs } from 'expo-router';
import React from 'react';
import { BottomNavigation } from '../../src/components/ui/BottomNavigation/BottomNavigation';

export default function TabLayout() {
    return (
        <Tabs
            tabBar={(props) => <BottomNavigation {...props} />}
            screenOptions={{ headerShown: false }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                }}
            />
            <Tabs.Screen
                name="transfer"
                options={{
                    title: 'Transfer',
                }}
            />
            <Tabs.Screen
                name="me"
                options={{
                    title: 'Me',
                }}
            />
        </Tabs>
    );
}
