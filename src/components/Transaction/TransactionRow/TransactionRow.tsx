import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Transaction } from '../../../api/types';
import { usePrivacy } from '../../../context/PrivacyContext';
import useTheme from '../../../hooks/useTheme';
import { Typography } from '../../ui/Typography/Typography';
import { TransactionAvatar } from '../TransactionAvatar/TransactionAvatar';

interface TransactionRowProps {
    transaction: Transaction;
}

export function TransactionRow({ transaction }: TransactionRowProps) {
    const theme = useTheme();
    const { hideIfPrivacy } = usePrivacy();

    const isReceived = transaction.direction === 'in';
    const amountColor = isReceived ? (theme.colors.success || '#4CAF50') : (theme.colors.error || '#F44336');
    const sign = isReceived ? '+' : '';
    const rawAmount = `${sign}$${transaction.amount}`;
    const displayAmount = hideIfPrivacy(rawAmount);

    const date = new Date(transaction.created_at);
    const formattedDate = date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

    const isInternal = transaction.sender_id === transaction.recipient_id;

    let displayName = '';
    let initials: string | undefined = undefined;

    if (isInternal) {
        displayName = isReceived ? transaction.sender_account_name : transaction.recipient_account_name;
        initials = displayName ? displayName.substring(0, 1) : '?';
    } else {
        displayName = isReceived ? transaction.sender_name : transaction.recipient_name;
    }

    return (
        <View style={[styles.transactionItem, { borderBottomColor: theme.colors.neutral10 || '#eee' }]}>
            <View style={styles.avatarContainer}>
                <TransactionAvatar
                    direction={transaction.direction as 'in' | 'out'}
                    size={50}
                    initials={initials}
                />
            </View>
            <View style={styles.transactionInfo}>
                <Typography variant="body" bold>{displayName}</Typography>
                <Typography variant="xs" color="neutral50" style={{ marginTop: 2 }}>{formattedDate}</Typography>
            </View>
            <View style={styles.transactionAmount}>
                <Typography variant="lg" bold style={{ color: amountColor }}>{displayAmount}</Typography>
                <Typography variant="sm" style={{ color: amountColor, textAlign: 'right' }}>
                    {isReceived ? 'Received' : 'Send'}
                </Typography>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    transactionItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
    },
    avatarContainer: {
        marginRight: 12,
    },
    transactionInfo: {
        flex: 1,
    },
    transactionAmount: {
        alignItems: 'flex-end',
    }
});
