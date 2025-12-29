export function detectPeaks(signal, samplingRate = 30) {
    // Simple local maxima detection with refractory period
    const peaks = [];
    const refractoryPeriod = Math.floor(0.25 * samplingRate); // 250ms (max 240bpm)

    // Threshold: e.g., 60% of max signal amplitude? 
    // Since we normalized to 0-1, let's say 0.5
    const threshold = 0.5;

    let lastPeakIndex = -refractoryPeriod;

    for (let i = 1; i < signal.length - 1; i++) {
        const current = signal[i];
        const prev = signal[i - 1];
        const next = signal[i + 1];

        if (current > prev && current > next && current > threshold) {
            if (i - lastPeakIndex > refractoryPeriod) {
                peaks.push(i);
                lastPeakIndex = i;
            }
        }
    }

    return peaks;
}

export function calculateHRV(peaks, samplingRate = 30) {
    if (peaks.length < 2) return { bpm: 0, rmssd: 0 };

    const intervals = [];
    for (let i = 1; i < peaks.length; i++) {
        const intervalFrames = peaks[i] - peaks[i - 1];
        const intervalMs = (intervalFrames / samplingRate) * 1000;
        intervals.push(intervalMs);
    }

    const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
    const bpm = 60000 / avgInterval;

    // RMSSD
    let sumSquaredDiff = 0;
    for (let i = 1; i < intervals.length; i++) {
        const diff = intervals[i] - intervals[i - 1];
        sumSquaredDiff += diff * diff;
    }
    const rmssd = Math.sqrt(sumSquaredDiff / (intervals.length - 1 || 1));

    return { bpm, rmssd };
}
