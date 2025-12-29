import { useCameraPermissions } from 'expo-camera';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { theme } from '../theme';

export default function WelcomeScreen() {
    const router = useRouter();
    const [permission, requestPermission] = useCameraPermissions();

    const handleStart = async () => {
        if (!permission?.granted) {
            const result = await requestPermission();
            if (!result.granted) return;
        }
        router.push('/instruction');
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#E0F2FE', '#F0FDFA']} // Soft Blue to Teal
                style={StyleSheet.absoluteFill}
            />

            <View style={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.emoji}>🩺</Text>
                    <Text style={styles.title}>Heart Health Scanner</Text>
                    <Text style={styles.subtitle}>Hypertension Risk Screening</Text>
                </View>

                <Card style={styles.infoCard}>
                    <Text style={styles.cardTitle}>How it works</Text>
                    <Text style={styles.cardText}>
                        We use your camera's flashlight to detect subtle blood flow changes in your fingertip (PPG) to estimate hypertension risk.
                    </Text>
                </Card>

                <View style={styles.disclaimerBox}>
                    <Text style={styles.disclaimerIcon}>⚠️</Text>
                    <View>
                        <Text style={styles.disclaimerTitle}>NOT A MEDICAL DEVICE</Text>
                        <Text style={styles.disclaimerText}>
                            Results are for wellness purposes only. Consult a doctor for any health concerns.
                        </Text>
                    </View>
                </View>

                <View style={styles.footer}>
                    <Button title="Start Measurement" onPress={handleStart} />
                    <Text style={styles.privacyText}>All processing happens on your device</Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        flex: 1,
        padding: theme.spacing.l,
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
        alignItems: 'center',
        marginBottom: theme.spacing.xl,
    },
    emoji: {
        fontSize: 64,
        marginBottom: theme.spacing.m,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        color: theme.colors.text,
        textAlign: 'center',
        marginBottom: theme.spacing.s,
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: 18,
        color: theme.colors.textSecondary,
        fontWeight: '500',
    },
    infoCard: {
        width: '100%',
        marginBottom: theme.spacing.l,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: theme.colors.text,
        marginBottom: theme.spacing.s,
    },
    cardText: {
        ...theme.text.body,
        color: theme.colors.textSecondary,
        fontSize: 15,
        lineHeight: 22,
    },
    disclaimerBox: {
        flexDirection: 'row',
        backgroundColor: '#FFF7ED', // Soft Orange
        padding: theme.spacing.m,
        borderRadius: theme.borderRadius.m,
        marginBottom: theme.spacing.xxl,
        borderWidth: 1,
        borderColor: '#FFEDD5',
        alignItems: 'flex-start',
    },
    disclaimerIcon: {
        fontSize: 20,
        marginRight: theme.spacing.s,
        marginTop: 2,
    },
    disclaimerTitle: {
        fontSize: 12,
        fontWeight: '700',
        color: theme.colors.warning,
        marginBottom: 2,
        letterSpacing: 0.5,
    },
    disclaimerText: {
        fontSize: 13,
        color: theme.colors.textSecondary,
        lineHeight: 18,
        maxWidth: '95%',
    },
    footer: {
        width: '100%',
        alignItems: 'center',
        gap: theme.spacing.m,
    },
    privacyText: {
        fontSize: 12,
        color: theme.colors.textSecondary,
        opacity: 0.8,
    }
});
