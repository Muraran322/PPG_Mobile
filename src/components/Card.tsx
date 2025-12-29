import React from 'react';
import { StyleSheet, View } from 'react-native';
import { theme } from '../theme';

export function Card({ children, style }) {
    return (
        <View style={[styles.container, theme.shadows.soft, style]}>
            {children}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: theme.colors.card,
        borderRadius: theme.borderRadius.m, // 16px
        padding: theme.spacing.l,
        marginBottom: theme.spacing.m,
    },
});
