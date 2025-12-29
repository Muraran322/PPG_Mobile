// Simple Butterworth Bandpass Filter (approximate)
// or 2nd order IIR filter
// For PPG, we want 0.5Hz - 4Hz (30 - 240 BPM)

export function bandpassFilter(signal, samplingRate = 30) {
    // Use a simple moving average or a proper IIR filter
    // Currently implementing a simple difference based detrending + moving average
    // Better: use a library or a direct difference equation

    // High pass: y[n] = x[n] - x[n-1]
    // Low pass: Moving average over ~5 frames

    const filtered = [];
    if (signal.length < 2) return signal;

    // 1. Detrending (High-pass approx)
    // x[n] = signal[n] - signal[n-1]
    const detrended = [];
    for (let i = 1; i < signal.length; i++) {
        detrended.push(signal[i] - signal[i - 1]);
    }

    // 2. Smoothing (Low-pass approx)
    // Simple moving average of window 5
    for (let i = 0; i < detrended.length; i++) {
        let sum = 0;
        let count = 0;
        for (let j = Math.max(0, i - 4); j <= i; j++) {
            sum += detrended[j];
            count++;
        }
        filtered.push(sum / count);
    }

    // Normalize
    const max = Math.max(...filtered);
    const min = Math.min(...filtered);
    const range = max - min || 1;

    return filtered.map(v => (v - min) / range);
}
