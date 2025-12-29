import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { theme } from '../theme';

export function Button({ title, onPress, variant = 'primary', loading = false, disabled = false }) {
    const isPrimary = variant === 'primary';

    return (
        <TouchableOpacity
            style={[
                styles.container,
                isPrimary ? styles.primary : styles.secondary,
                disabled && styles.disabled,
                isPrimary && theme.shadows.soft // Add shadow only to primary for float effect
            ]}
            onPress={onPress}
            activeOpacity={0.8}
            disabled={disabled || loading}
        >
            {loading ? (
                <ActivityIndicator color={isPrimary ? '#FFF' : theme.colors.primary} />
            ) : (
                <Text style={[styles.text, isPrimary ? styles.textPrimary : styles.textSecondary]}>
                    {title}
                </Text>
            )}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingVertical: 14, // Slightly taller for better touch target
        paddingHorizontal: theme.spacing.xl,
        borderRadius: theme.borderRadius.circle, // Pill shape
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 160,
    },
    primary: {
        backgroundColor: theme.colors.primary,
    },
    secondary: {
        backgroundColor: 'transparent',
        borderWidth: 1.5,
        borderColor: theme.colors.primary,
    },
    disabled: {
        opacity: 0.5,
        backgroundColor: '#94A3B8',
        borderColor: 'transparent',
    },
    text: {
        fontSize: 16,
        fontWeight: '600',
        letterSpacing: 0.5,
    },
    textPrimary: {
        color: '#FFF',
    },
    textSecondary: {
        color: theme.colors.primary,
    },
});
