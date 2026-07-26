// ===========================================
// Calculate Student Risk Score
// ===========================================

export const calculateRisk = (student) => {

    let score = 0;

    score += student.faceMissing * 10;

    score += student.cameraOff * 20;

    score += student.lookingAway * 5;

    score += student.multipleFaces * 30;

    score += student.sleeping * 25;

    score += student.mobileDetected * 35;

    if (score > 100)
        score = 100;

    return score;

};

// ===========================================
// Risk Level
// ===========================================

export const getRiskLevel = (score) => {

    if (score <= 20) {

        return {

            label: "SAFE",

            color: "#2ecc71"

        };

    }

    if (score <= 50) {

        return {

            label: "MEDIUM",

            color: "#f39c12"

        };

    }

    return {

        label: "HIGH",

        color: "#e74c3c"

    };

};