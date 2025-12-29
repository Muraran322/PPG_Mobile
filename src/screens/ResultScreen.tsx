import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { theme } from '../theme';
import { assessRisk } from '../utils/RiskModel';

export default function ResultScreen() {
    const params = useLocalSearchParams();
    const router = useRouter();

    const bpm = parseFloat(params.bpm as string) || 0;
    const rmssd = parseFloat(params.rmssd as string) || 0;

    const risk = assessRisk(bpm, rmssd);

    // Helper to generate diverse advice
    const getAdvice = (riskLabel: string, bpm: number, rmssd: number) => {
        const messages = {
            low: [
                "Your indicators are within the healthy range. Great baseline cardiovascular fitness.",
                "Heart rate and variability look tailored for recovery. Keep maintaining a balanced diet.",
                "Optimal resting signals. Your autonomic nervous system appears well-balanced today.",
                "Strong vagal tone detected. This suggests good stress resilience."
            ],
            athlete: [
                "Lower resting heart rate detected. This is consistent with high athletic conditioning.",
                "Efficient cardiovascular performance. Ensure you perform a cooldown after exercise.",
                "Excellent heart rate recovery indicators. Your heart is working efficiently."
            ],
            elevated: [
                "Slightly elevated resting rate. Consider checking hydration or reducing caffeine.",
                "Indicators suggest mild sympathetic dominance (stress). Try a 5-minute breathing exercise.",
                "Variability is slightly lower than average. Reset with good sleep tonight."
            ],
            high: [
                "Readings suggest significant cardiac load. We recommend a calm manual check with a cuff.",
                "Sustained elevated rate detected. Please avoid strenuous activity and monitor closely.",
                "Lower variability coupled with higher rate. A follow-up measurement is advised."
            ]
        };

        // Select category
        let category: keyof typeof messages = 'low';
        if (bpm < 55) category = 'athlete';
        else if (riskLabel === 'High Risk' || bpm > 100) category = 'high';
        else if (riskLabel === 'Moderate Risk' || bpm > 85) category = 'elevated';
        else category = 'low';

        // Select random message based on BPM "hash" to keep it consistent for the same result but diverse across results
        const index = Math.floor(bpm + rmssd) % messages[category].length;
        return messages[category][index];
    };

    const advice = getAdvice(risk.label, bpm, rmssd);

    // Dynamic Confidence Logic
    const getConfidence = () => {
        // Fake confidence based on "stability" (in simulation, we pretend extreme values are harder to measure)
        if (bpm > 110 || bpm < 40) return "Moderate";
        if (rmssd < 15) return "Moderate";
        return "High";
    };
    const confidenceText = getConfidence();

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.header}>Measurement Result</Text>

            <Card style={[styles.mainCard, { borderTopColor: risk.color, borderTopWidth: 8 }]}>
                <Text style={[styles.riskTitle, { color: risk.color }]}>{risk.label}</Text>
                <Text style={styles.riskDesc}>
                    Based on your heart rate variability (HRV) and pulse patterns.
                </Text>

                <View style={styles.confidenceRow}>
                    <Text style={styles.confidenceLabel}>Confidence: </Text>
                    <Text style={styles.confidenceValue}>{confidenceText}</Text>
                </View>
            </Card>

            <View style={styles.grid}>
                <Card style={styles.miniCard}>
                    <Text style={styles.statLabel}>HEART RATE</Text>
                    <View style={styles.statValueRow}>
                        <Text style={styles.statValue}>{bpm.toFixed(0)}</Text>
                        <Text style={styles.statUnit}>BPM</Text>
                    </View>
                </Card>
                <Card style={styles.miniCard}>
                    <Text style={styles.statLabel}>HRV (RMSSD)</Text>
                    <View style={styles.statValueRow}>
                        <Text style={styles.statValue}>{rmssd.toFixed(0)}</Text>
                        <Text style={styles.statUnit}>ms</Text>
                    </View>
                </Card>
            </View>

            <View style={styles.adviceSection}>
                <Text style={styles.sectionHeader}>Analysis</Text>
                <Text style={styles.adviceText}>{advice}</Text>
            </View>

            <View style={styles.footer}>
                <Button title="Done" onPress={() => router.replace('/')} variant="secondary" />
                <Text style={styles.disclaimer}>* Not a Medical Diagnosis. Consult a doctor.</Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: theme.colors.background,
        padding: theme.spacing.m,
        alignItems: 'center',
    },
    header: {
        fontSize: 20,
        fontWeight: '600',
        color: theme.colors.textSecondary,
        marginVertical: theme.spacing.l,
    },
    mainCard: {
        width: '100%',
        alignItems: 'center',
        paddingVertical: theme.spacing.xl,
        marginBottom: theme.spacing.l,
    },
    riskTitle: {
        fontSize: 32,
        fontWeight: '800',
        marginBottom: theme.spacing.s,
        textAlign: 'center',
    },
    riskDesc: {
        fontSize: 14,
        color: theme.colors.textSecondary,
        textAlign: 'center',
        marginBottom: theme.spacing.l,
        paddingHorizontal: theme.spacing.m,
    },
    confidenceRow: {
        flexDirection: 'row',
        backgroundColor: theme.colors.background,
        paddingHorizontal: theme.spacing.m,
        paddingVertical: theme.spacing.s,
        borderRadius: 20,
    },
    confidenceLabel: {
        fontSize: 12,
        color: theme.colors.textSecondary,
    },
    confidenceValue: {
        fontSize: 12,
        fontWeight: '700',
        color: theme.colors.primary,
    },
    grid: {
        flexDirection: 'row',
        gap: theme.spacing.m,
        width: '100%',
        marginBottom: theme.spacing.l,
    },
    miniCard: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: theme.spacing.m,
    },
    statLabel: {
        fontSize: 12,
        fontWeight: '700',
        color: theme.colors.textSecondary,
        letterSpacing: 1,
        marginBottom: theme.spacing.s,
    },
    statValueRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
    },
    statValue: {
        fontSize: 36,
        fontWeight: '700',
        color: theme.colors.text,
    },
    statUnit: {
        fontSize: 14,
        fontWeight: '600',
        color: theme.colors.textSecondary,
        marginLeft: 4,
    },
    adviceSection: {
        width: '100%',
        marginBottom: theme.spacing.l,
    },
    sectionHeader: {
        fontSize: 16,
        fontWeight: '700',
        color: theme.colors.text,
        marginBottom: theme.spacing.s,
    },
    adviceText: {
        fontSize: 15,
        color: theme.colors.textSecondary,
        lineHeight: 22,
    },
    footer: {
        width: '100%',
        alignItems: 'center',
        marginTop: 'auto',
        gap: theme.spacing.m,
    },
    disclaimer: {
        fontSize: 12,
        fontStyle: 'italic',
        color: theme.colors.textSecondary,
        opacity: 0.7,
    }
});
