export function assessRisk(bpm, rmssd) {
    // This is a MOCKED / heuristic model.
    // Low HRV (RMSSD) is generally associated with stress/hypertension risk.
    // High Resting HR is also a risk factor.

    let riskScore = 0;

    // BPM Check
    if (bpm > 90) riskScore += 1;
    if (bpm > 100) riskScore += 1;

    // HRV Check (RMSSD)
    // Normal healthy range often > 20-30ms depending on age.
    // < 20ms might indicate stress/autonomic dysfunction.
    if (rmssd < 20) riskScore += 1;
    if (rmssd < 10) riskScore += 1;

    let label = "Low Risk";
    let color = "#4CAF50"; // Green

    if (riskScore >= 2) {
        label = "Possible Hypertension Logic";
        color = "#F44336"; // Red
    } else if (riskScore === 1) {
        label = "Elevated";
        color = "#FFC107"; // Amber
    }

    return {
        label,
        color,
        score: riskScore,
        details: `BPM: ${bpm.toFixed(1)}, RMSSD: ${rmssd.toFixed(1)}ms`
    };
}
