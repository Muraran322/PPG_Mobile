import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { theme } from '../theme';

export default function InstructionScreen() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <Text style={styles.headerTitle}>How to Measure</Text>

            <View style={styles.stepsList}>
                <Card style={styles.stepCard}>
                    <View style={styles.stepHeader}>
                        <View style={styles.stepBadge}><Text style={styles.stepNum}>1</Text></View>
                        <Text style={styles.stepTitle}>Position Finger</Text>
                    </View>
                    <Text style={styles.stepContent}>
                        Place your index finger gently over the <Text style={styles.bold}>back camera</Text> and flash.
                    </Text>
                </Card>

                <Card style={styles.stepCard}>
                    <View style={styles.stepHeader}>
                        <View style={styles.stepBadge}><Text style={styles.stepNum}>2</Text></View>
                        <Text style={styles.stepTitle}>Hold Steady</Text>
                    </View>
                    <Text style={styles.stepContent}>
                        Keep your hand relaxed. Do not press hard, as this restricts blood flow.
                    </Text>
                </Card>

                <Card style={styles.stepCard}>
                    <View style={styles.stepHeader}>
                        <View style={styles.stepBadge}><Text style={styles.stepNum}>3</Text></View>
                        <Text style={styles.stepTitle}>Wait 30s</Text>
                    </View>
                    <Text style={styles.stepContent}>
                        Remain still while we capture your pulse waveform.
                    </Text>
                </Card>
            </View>

            <Button title="Ready, Start" onPress={() => router.push('/measure')} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
        padding: theme.spacing.l,
        justifyContent: 'center',
    },
    headerTitle: {
        ...theme.text.h2,
        marginBottom: theme.spacing.xl,
        textAlign: 'center',
    },
    stepsList: {
        marginBottom: theme.spacing.xl,
    },
    stepCard: {
        marginBottom: theme.spacing.m,
        padding: theme.spacing.m,
    },
    stepHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: theme.spacing.s,
    },
    stepBadge: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: theme.colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: theme.spacing.s,
    },
    stepNum: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 14,
    },
    stepTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: theme.colors.text,
    },
    stepContent: {
        ...theme.text.body,
        color: theme.colors.textSecondary,
        paddingLeft: 36, // Align with title
        fontSize: 15,
    },
    bold: {
        fontWeight: '700',
        color: theme.colors.primary,
    }
});
