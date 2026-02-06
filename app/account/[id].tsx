import { TransactionRow } from '@/src/components/Transaction/TransactionRow/TransactionRow';
import { FlashList } from '@shopify/flash-list';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import React, { useMemo } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { Transaction } from '../../src/api/types';
import { Button } from '../../src/components/ui/Button/Button';
import { IconButton } from '../../src/components/ui/IconButton/IconButton';
import { Typography } from '../../src/components/ui/Typography/Typography';
import { usePrivacy } from '../../src/context/PrivacyContext';
import { useAccount } from '../../src/data/account/useAccount';
import { useTransactions } from '../../src/data/transaction/useTransactions';
import useTheme from '../../src/hooks/useTheme';

export default function AccountDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const theme = useTheme();
    const { isBalanceVisible, toggleBalanceVisibility, hideIfPrivacy } = usePrivacy();

    const accountId = id ? parseInt(id) : 0;
    const { data: account, isLoading: isAccountLoading, error: accountError } = useAccount(accountId);

    const {
        data: transactionsData,
        isLoading: isTransactionsLoading,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage
    } = useTransactions({ account_id: accountId, per_page: 10 });

    const transactions = useMemo(() => {
        return transactionsData?.pages.flatMap(page => page.data) || [];
    }, [transactionsData]);

    const handleBack = () => {
        router.back();
    };

    const renderItem = ({ item }: { item: Transaction }) => {
        return <TransactionRow transaction={item} />;
    };

    const renderFooter = () => {
        if (isFetchingNextPage) {
            return (
                <View style={{ padding: 20 }}>
                    <ActivityIndicator size="small" color={theme.colors.primary} />
                </View>
            );
        }
        return <View style={{ height: 20 }} />;
    };

    if (isAccountLoading) {
        return (
            <View style={[styles.container, styles.center, { backgroundColor: theme.colors.white }]}>
                <ActivityIndicator size="large" color={theme.colors.primary} />
            </View>
        );
    }

    if (accountError || !account) {
        return (
            <View style={[styles.container, styles.center, { backgroundColor: theme.colors.white }]}>
                <Typography variant="body" color="error">
                    Failed to load account details.
                </Typography>
                <IconButton
                    icon="arrow-back"
                    onPress={handleBack}
                    style={{ marginTop: 20 }}
                />
            </View>
        );
    }

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.white }]}>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.headerContainer}>
                <View style={styles.headerNav}>
                    <IconButton
                        icon="chevron-back"
                        onPress={handleBack}
                        variant="ghost"
                        size={24}
                    />
                    <Typography variant="lg" bold style={styles.title}>
                        {account.name}
                    </Typography>
                    <View style={{ width: 40 }} />
                </View>

                <View style={styles.balanceWrapper}>
                    <View>
                        <Typography variant="body" color="neutral50" style={{ marginBottom: 4 }}>
                            Total Balance
                        </Typography>
                        <Typography variant="xxl" bold>
                            {hideIfPrivacy(`$${account.balance}`)}
                        </Typography>
                    </View>
                    <IconButton
                        icon={isBalanceVisible ? 'eye-off' : 'eye'}
                        onPress={toggleBalanceVisibility}
                        size={24}
                        style={{ marginLeft: 16 }}
                        backgroundColor="transparent"
                    />
                </View>
            </View>

            <View style={[styles.bottomSheet, { backgroundColor: theme.colors.white, borderColor: theme.colors.neutral10 || '#E0E0E0' }]}>
                <View style={styles.actionButtonsContainer}>
                    <Button
                        title="Add Fund"
                        icon="add"
                        variant="rounded"
                        style={styles.actionButton}
                        onPress={() => { }}
                    />
                    <Button
                        title="Send Fund"
                        icon="paper-plane"
                        variant="rounded"
                        style={styles.actionButton}
                        onPress={() => { }}
                    />
                </View>

                <Typography variant="lg" bold style={{ marginBottom: 16, width: '100%' }}>
                    Transactions
                </Typography>

                <View style={styles.content}>
                    {isTransactionsLoading && !transactions.length ? (
                        <ActivityIndicator size="large" color={theme.colors.primary} style={{ marginTop: 20 }} />
                    ) : transactions.length > 0 ? (
                        <FlashList
                            data={transactions}
                            renderItem={renderItem}
                            estimatedItemSize={80}
                            keyExtractor={(item) => item.id.toString()}
                            onEndReached={() => {
                                if (hasNextPage) fetchNextPage();
                            }}
                            onEndReachedThreshold={0.5}
                            ListFooterComponent={renderFooter}
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={{ paddingBottom: 20 }}
                        />
                    ) : (
                        <Typography variant="body" align="center" color="neutral50" style={{ marginTop: 20 }}>
                            No transactions found
                        </Typography>
                    )}
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    center: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerContainer: {
        padding: 20,
        paddingTop: 60,
        height: '30%',
    },
    headerNav: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 20,
        marginLeft: -12,
    },
    title: {
        flex: 1,
        textAlign: 'center',
        marginRight: 28,
    },
    balanceWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 10,
    },
    bottomSheet: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        height: '70%',
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        borderWidth: 1,
        paddingVertical: 24,
        paddingHorizontal: 24,
        alignItems: 'center',
        // Shadow for bottom sheet look
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        shadowRadius: 10,
        elevation: 10,
    },
    actionButtonsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
        marginBottom: 30,
    },
    actionButton: {
        minWidth: 140,
    },
    content: {
        width: '100%',
        flex: 1,
    },
});
