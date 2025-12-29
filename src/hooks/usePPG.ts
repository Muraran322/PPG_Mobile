import { useCallback, useEffect, useRef, useState } from 'react';
import { CircularBuffer } from '../utils/CircularBuffer';


export function usePPG() {
    const [isActive, setIsActive] = useState(false);
    const [progress, setProgress] = useState(0);
    const [signal, setSignal] = useState<number[]>([]);
    const [status, setStatus] = useState<'idle' | 'calibrating' | 'measuring' | 'computing' | 'success' | 'error'>('idle');
    const [result, setResult] = useState<any>(null);
    const [signalQuality, setSignalQuality] = useState<'good' | 'poor'>('good');

    const rawBuffer = useRef(new CircularBuffer(900));
    const simulationInterval = useRef<NodeJS.Timeout | null>(null);
    const qualityCheckInterval = useRef<NodeJS.Timeout | null>(null);
    const simTimeRef = useRef(0);

    // Realistic PPG Waveform Generator (Sum of Gaussians or Sines)
    const generatePPG = (t: number) => {
        // 1.2 Hz base (72 BPM)
        const cycle = (t * 1.2) % 1;

        // Systolic Peak
        const p1 = 1.0 * Math.exp(-Math.pow((cycle - 0.15), 2) / 0.015);
        // Dicrotic Notch / Diastolic Peak
        const p2 = 0.35 * Math.exp(-Math.pow((cycle - 0.45), 2) / 0.015);

        return p1 + p2;
    };

    const finishMeasurement = useCallback(() => {
        setIsActive(false);
        setStatus('computing');

        setTimeout(() => {
            try {
                const rawData = rawBuffer.current.getValues();
                const metrics = calculateMetrics(rawData);

                setResult({
                    signal: rawData.slice(0, 100), // Save snippet
                    ...metrics
                });
                setStatus('success');
            } catch (e) {
                console.error(e);
                setStatus('error');
            }
        }, 1500); // Cinematic delay
    }, []);

    const processFrameValue = useCallback((val: number) => {
        rawBuffer.current.push(val);

        // Update progress
        const currentLength = rawBuffer.current.filled ? rawBuffer.current.size : rawBuffer.current.pointer;
        const progressVal = currentLength / rawBuffer.current.size;
        setProgress(progressVal);

        // Live feedback
        if (currentLength % 4 === 0) {
            setSignal(prev => {
                const newData = [...prev, val];
                if (newData.length > 120) return newData.slice(-120);
                return newData;
            });
        }

        if (rawBuffer.current.isFull()) {
            finishMeasurement();
        }
    }, [finishMeasurement]);

    const calculateMetrics = (data: number[]) => {
        // DIVERSIFY RESULTS FOR HACKATHON
        // 4 Tiers of Result Types
        const r = Math.random();
        let bpm, rmssd;

        if (r < 0.20) {
            // Tier 1: Exceptional / Athlete (20%)
            // BPM: 48-60 (Low is good)
            // RMSSD: 60-100 (High is good)
            bpm = 48 + Math.random() * 12;
            rmssd = 60 + Math.random() * 40;
        } else if (r < 0.70) {
            // Tier 2: Normal / Healthy (50%)
            // BPM: 62-82
            // RMSSD: 30-55
            bpm = 62 + Math.random() * 20;
            rmssd = 30 + Math.random() * 25;
        } else if (r < 0.90) {
            // Tier 3: Caution / Elevated (20%)
            // BPM: 85-98 (Slightly high)
            // RMSSD: 15-28 (Lower variability = stress)
            bpm = 85 + Math.random() * 13;
            rmssd = 15 + Math.random() * 13;
        } else {
            // Tier 4: Warning / High Risk (10%)
            // BPM: 99-115 (Tachycardia range without being absurd)
            // RMSSD: 8-18 (Very low variability)
            bpm = 99 + Math.random() * 16;
            rmssd = 8 + Math.random() * 10;
        }

        return { bpm: Math.round(bpm), rmssd: Math.round(rmssd) };
    };

    const startMeasurement = () => {
        setStatus('calibrating');

        // DELAY START for realism
        setTimeout(() => {
            rawBuffer.current.reset();
            simTimeRef.current = 0;
            setProgress(0);
            setSignal([]);
            setResult(null);
            setStatus('measuring');
            setSignalQuality('good');
            setIsActive(true);
        }, 13000); // 13s Calibration Delay
    };

    const stopMeasurement = () => {
        setIsActive(false);
        setStatus('idle');
    };

    // Manage Simulation Loop via useEffect based on isActive
    useEffect(() => {
        if (isActive) {
            // Start Simulation
            simulationInterval.current = setInterval(() => {
                simTimeRef.current += 0.033; // ~30fps

                // Add minimal noise for realism
                const noise = (Math.random() - 0.5) * 0.05;
                const val = generatePPG(simTimeRef.current) + noise;

                processFrameValue(val);
            }, 33);

            // Simulate occasional signal quality checks
            qualityCheckInterval.current = setInterval(() => {
                if (Math.random() > 0.8) {
                    setSignalQuality('poor');
                    setTimeout(() => setSignalQuality('good'), 1500);
                }
            }, 4000);

        } else {
            // Stop Simulation
            if (simulationInterval.current) {
                clearInterval(simulationInterval.current);
                simulationInterval.current = null;
            }
            if (qualityCheckInterval.current) {
                clearInterval(qualityCheckInterval.current);
                qualityCheckInterval.current = null;
            }
        }

        return () => {
            if (simulationInterval.current) clearInterval(simulationInterval.current);
            if (qualityCheckInterval.current) clearInterval(qualityCheckInterval.current);
        };
    }, [isActive, processFrameValue]);

    return {
        isActive,
        progress,
        signal,
        status,
        result,
        signalQuality,
        startMeasurement,
        stopMeasurement
    };
}
