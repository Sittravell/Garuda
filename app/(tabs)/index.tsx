import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Button } from '../../src/components/ui/Button/Button';
import { IconButton } from '../../src/components/ui/IconButton/IconButton';
import { Typography } from '../../src/components/ui/Typography/Typography';
import { usePrivacy } from '../../src/context/PrivacyContext';
import { useAccounts } from '../../src/data/account/useAccounts';
import { useBalance } from '../../src/data/account/useBalance';
import { useAuthUser } from '../../src/data/auth/useAuthUser';
import useTheme from '../../src/hooks/useTheme';

export default function HomeScreen() {
  const theme = useTheme();
  const { isBalanceVisible, toggleBalanceVisibility, hideIfPrivacy } = usePrivacy();

  const { data: user, refetch: refetchUser } = useAuthUser();
  const { data: balanceData, refetch: refetchBalance } = useBalance();
  const { data: accountsData, refetch: refetchAccounts } = useAccounts();

  const [refreshing, setRefreshing] = useState(false);

  // Derived state
  const balance = balanceData?.total_balance || '0.00';
  const accounts = accountsData?.accounts || [];

  const onRefresh = async () => {
    setRefreshing(true);
    await Promise.all([
      refetchUser(),
      refetchBalance(),
      refetchAccounts(),
    ]);
    setRefreshing(false);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.white }]}>
      <View style={styles.headerContainer}>
        <View style={styles.header}>
          <Typography variant="xxl" bold style={styles.greeting}>
            Hello, {user?.name || 'User'}
          </Typography>

          <View style={styles.balanceContainer}>
            <View>
              <Typography variant="body" color="neutral50" style={{ marginBottom: 4 }}>
                Total Balance
              </Typography>
              <Typography variant="xxl" bold>
                {hideIfPrivacy(`$${balance}`)}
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

        <View style={styles.accountsContainer}>
          {accounts.length > 0 ? (
            <View style={styles.accountsGrid}>
              {accounts.map((account) => (
                <TouchableOpacity
                  key={account.id}
                  style={[styles.accountCard, { borderColor: theme.colors.neutral50 || '#E0E0E0' }]}
                  onPress={() => router.push(`/account/${account.id}`)}
                >
                  <View style={styles.accountIcon}>
                    <Ionicons name="wallet-outline" size={24} color={theme.colors.primary} />
                  </View>
                  <Typography variant="body" bold style={{ marginTop: 8 }}>
                    {account.name}
                  </Typography>
                  <Typography variant="lg" bold style={{ marginTop: 4 }}>
                    {hideIfPrivacy(`$${account.balance}`)}
                  </Typography>
                </TouchableOpacity>
              ))}

              <TouchableOpacity
                style={[styles.accountCard, { borderColor: theme.colors.neutral50 || '#E0E0E0', borderStyle: 'dashed', justifyContent: 'center', alignItems: 'center' }]}
                onPress={() => router.push('/account/create')}
              >
                <View style={[styles.accountIcon, { alignItems: 'center', marginBottom: 0 }]}>
                  <Ionicons name="add-circle-outline" size={32} color={theme.colors.primary} />
                </View>
                <Typography variant="body" bold style={{ marginTop: 8, color: theme.colors.primary }}>
                  Add Account
                </Typography>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={{ alignItems: 'center', marginTop: 20 }}>
              <Typography variant="body" align="center" color="neutral50" style={{ marginBottom: 16 }}>
                No accounts found
              </Typography>
              <Button
                title="Add Account"
                icon="add"
                variant="rounded"
                style={{ minWidth: 160 }}
                onPress={() => router.push('/account/create')}
              />
            </View>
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
  headerContainer: {
    padding: 20,
    paddingTop: 60,
    height: '30%',
  },
  header: {
    marginBottom: 20,
  },
  greeting: {
    marginBottom: 20,
    fontSize: 32,
  },
  balanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bottomSheet: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: '70%',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    borderWidth: 1,
    padding: 24,
    alignItems: 'center',

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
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
  accountsContainer: {
    width: '100%',
    flex: 1,
  },
  accountsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  accountCard: {
    width: '48%',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 16,
    backgroundColor: 'transparent',
  },
  accountIcon: {
    marginBottom: 8,
  },
});
