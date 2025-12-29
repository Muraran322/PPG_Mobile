export const theme = {
    colors: {
        primary: '#2563EB', // Medical Blue
        primaryDark: '#1E40AF',
        secondary: '#14B8A6', // Teal
        error: '#EF4444', // High Risk
        warning: '#F59E0B', // Moderate Risk
        success: '#22C55E', // Low Risk
        background: '#F8FAFC', // Soft off-white
        card: '#FFFFFF',
        text: '#0F172A', // Almost black
        textSecondary: '#475569',
        border: '#E2E8F0',
    },
    spacing: {
        xs: 4,
        s: 8,
        m: 16,
        l: 24,
        xl: 32,
        xxl: 48,
    },
    text: {
        h1: { fontSize: 32, fontWeight: '700', color: '#0F172A' },
        h2: { fontSize: 24, fontWeight: '600', color: '#0F172A' },
        h3: { fontSize: 20, fontWeight: '600', color: '#0F172A' },
        body: { fontSize: 16, color: '#0F172A', lineHeight: 24 },
        label: { fontSize: 14, fontWeight: '500', color: '#475569' },
        caption: { fontSize: 12, color: '#94A3B8' },
    },
    borderRadius: {
        s: 8,
        m: 16, // Medical cards usually have softer 16px radius
        l: 24,
        circle: 9999,
    },
    shadows: {
        soft: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.05,
            shadowRadius: 12,
            elevation: 3,
        }
    }
};
