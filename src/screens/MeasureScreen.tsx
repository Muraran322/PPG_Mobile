import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from '../components/Button';
import { usePPG } from '../hooks/usePPG';

export default function MeasureScreen() {
  const {
    isActive,
    progress,
    signal,
    status,
    signalQuality,
    startMeasurement,
    stopMeasurement,
    result
  } = usePPG();

  const router = useRouter();
  const [permission, requestPermission] = useCameraPermissions();

  useEffect(() => {
    if (status === 'success' && result) {
      router.replace({
        pathname: '/result',
        params: { bpm: result.bpm.toString(), rmssd: result.rmssd.toString() }
      });
    }
  }, [status, result]);

  useEffect(() => {
    if (permission && !permission.granted) {
      requestPermission();
    }
  }, [permission]);

  // Graph Visualization
  const renderGraph = () => {
    if (signal.length < 2) return null;
    // Normalize signal for display (0-1 approx)
    const max = Math.max(...signal);
    const min = Math.min(...signal);
    const range = max - min || 1;

    return (
      <View style={styles.graphContainer}>
        <View style={styles.graphLine}>
          {signal.map((val, idx) => {
            const normalized = (val - min) / range;
            return (
              <View
                key={idx}
                style={{
                  position: 'absolute',
                  left: `${(idx / signal.length) * 100}% `,
                  bottom: `${normalized * 80 + 10}% `,
                  width: 3,
                  height: 3,
                  borderRadius: 1.5,
                  backgroundColor: '#EF4444' // Red pulse color
                }}
              />
            );
          })}
        </View>
      </View>
    );
  };

  if (!permission) return <View />;
  if (!permission.granted) return <View style={styles.container}><Text>Camera Permission Required</Text></View>;

  return (
    <View style={styles.container}>
      <View style={styles.cameraContainer}>
        <CameraView
          style={StyleSheet.absoluteFill}
          facing="back"
          enableTorch={isActive}
        />

        {/* Dark Overlay for Focus */}
        <View style={styles.overlay}>
          {status === 'calibrating' ? (
            <View style={styles.idleContainer}>
              <Text style={styles.statusText}>Calibrating Sensor...</Text>
              <Text style={styles.instruction}>Hold still...</Text>
            </View>
          ) : status === 'computing' ? (
            <Text style={styles.statusText}>Analyzing Blood Flow...</Text>
          ) : isActive ? (
            <>
              <View style={styles.qualityBadge}>
                <View style={[styles.qualityDot, { backgroundColor: signalQuality === 'good' ? '#22C55E' : '#EAB308' }]} />
                <Text style={styles.qualityText}>Signal: {signalQuality === 'good' ? 'Great' : 'Poor - Hold Steady'}</Text>
              </View>

              {renderGraph()}

              <View style={styles.progressContainer}>
                <Text style={styles.progressText}>{Math.round(progress * 100)}%</Text>
              </View>
            </>
          ) : (
            <View style={styles.idleContainer}>
              <Text style={styles.instruction}>Cover camera & flash with finger</Text>
            </View>
          )}
        </View>
      </View>

      <View style={styles.controls}>
        {isActive ? (
          <Button title="Cancel" onPress={stopMeasurement} variant="secondary" />
        ) : (
          <Button title="Start Measurement" onPress={startMeasurement} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A', // Dark background for measurement
  },
  cameraContainer: {
    flex: 3,
    width: '100%',
    backgroundColor: '#000',
    overflow: 'hidden',
    position: 'relative',
    borderRadius: 0,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15, 23, 42, 0.4)', // Darkened overlay
    justifyContent: 'center',
    alignItems: 'center',
  },
  idleContainer: {
    padding: 24,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 16,
  },
  instruction: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  statusText: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: '700',
  },
  qualityBadge: {
    position: 'absolute',
    top: 60,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  qualityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  qualityText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
  graphContainer: {
    width: '90%',
    height: 120,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.2)',
    marginTop: 20,
  },
  graphLine: {
    width: '100%',
    height: '100%',
  },
  progressContainer: {
    marginTop: 20,
  },
  progressText: {
    fontSize: 48,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.9)',
  },
  controls: {
    flex: 1,
    backgroundColor: '#0F172A',
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 20,
  }
});
