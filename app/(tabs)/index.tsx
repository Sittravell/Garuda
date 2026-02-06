import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AuthService } from '../../src/api/auth';
import { PayService } from '../../src/api/pay';
import { Account, User } from '../../src/api/types';
import { Button } from '../../src/components/Button/Button';
import { IconButton } from '../../src/components/IconButton/IconButton';
import { Typography } from '../../src/components/Typography/Typography';
import { usePrivacy } from '../../src/context/PrivacyContext';
import useTheme from '../../src/hooks/useTheme';

export default function HomeScreen() {
  const theme = useTheme();
  const { isBalanceVisible, toggleBalanceVisibility } = usePrivacy();
  const [user, setUser] = useState<User | null>(null);
  const [balance, setBalance] = useState<string>('0.00');
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    try {
      const userProfile = await AuthService.getUser();
      setUser(userProfile);
      const balanceData = await PayService.getBalance();
      setBalance(balanceData.total_balance);
      const accountsData = await PayService.getAccounts();
      setAccounts(accountsData.accounts);
    } catch (error) {
      console.error('Failed to fetch home data', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.white }]}>
      <View style={styles.headerContainer}>
        {/* Header Section */}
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
                {isBalanceVisible ? `$${balance}` : '******'}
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

      {/* Static Bottom Sheet */}
      <View style={[styles.bottomSheet, { backgroundColor: theme.colors.white, borderColor: theme.colors.neutral10 || '#E0E0E0' }]}>
        <View style={styles.actionButtonsContainer}>
          <Button
            title="Add"
            icon="add"
            variant="rounded"
            style={styles.actionButton}
            onPress={() => { }}
          />
          <Button
            title="Send"
            icon="paper-plane"
            variant="rounded"
            style={styles.actionButton}
            onPress={() => { }}
          />
        </View>

        {/* Account List */}
        <View style={styles.accountsContainer}>
          {accounts.length > 0 ? (
            <View style={styles.accountsGrid}>
              {accounts.map((account) => (
                <View key={account.id} style={[styles.accountCard, { borderColor: theme.colors.neutral20 || '#E0E0E0' }]}>
                  <View style={styles.accountIcon}>
                    <Ionicons name="wallet-outline" size={24} color={theme.colors.primary} />
                  </View>
                  <Typography variant="body" bold style={{ marginTop: 8 }}>
                    {account.name}
                  </Typography>
                  <Typography variant="lg" bold style={{ marginTop: 4 }}>
                    {isBalanceVisible ? `$${account.balance}` : '******'}
                  </Typography>
                </View>
              ))}
            </View>
          ) : (
            <Typography variant="body" align="center" color="neutral50" style={{ marginTop: 20 }}>
              No accounts found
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
    // Shadow for bottom sheet look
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
