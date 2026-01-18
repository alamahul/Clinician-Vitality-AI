export const METRICS = [
    {
        title: "Total Clinicians Monitored",
        value: "158",
        trend: "+12%",
        status: "good",
        description: "Active monitoring across 5 departments"
    },
    {
        title: "High-Risk Alerts (Active)",
        value: "14",
        trend: "+2",
        status: "critical",
        description: "Clinicians showing severed burnout signs"
    },
    {
        title: "Avg. Pajama Time",
        value: "2.5 hrs",
        trend: "-15m",
        status: "warning",
        description: "EHR access after 7 PM per clinician"
    },
    {
        title: "System-wide Vitality Score",
        value: "72%",
        trend: "-3%",
        status: "warning",
        description: "Aggregate mental health index"
    }
];

export const DEPARTMENT_DATA = [
    { name: 'ER', riskLevel: 'High', score: 35, clinicians: 42 },
    { name: 'ICU', riskLevel: 'High', score: 38, clinicians: 28 },
    { name: 'Psychiatry', riskLevel: 'Moderate', score: 55, clinicians: 24 },
    { name: 'Surgery', riskLevel: 'Moderate', score: 62, clinicians: 35 },
    { name: 'Pediatrics', riskLevel: 'Safe', score: 85, clinicians: 29 },
];

export const CHART_DATA = [
    { day: '1', pajamaTime: 45, burnoutProb: 12 },
    { day: '5', pajamaTime: 50, burnoutProb: 15 },
    { day: '10', pajamaTime: 80, burnoutProb: 25 },
    { day: '15', pajamaTime: 110, burnoutProb: 45 },
    { day: '20', pajamaTime: 130, burnoutProb: 65 },
    { day: '25', pajamaTime: 160, burnoutProb: 82 },
    { day: '30', pajamaTime: 150, burnoutProb: 78 },
];

export const RECOMMENDATIONS = [
    {
        id: 1,
        type: 'critical',
        title: "Action Required: Psychiatry Unit",
        message: "Unit needs 1 extra admin to reduce documentation load.",
        timestamp: "2h ago"
    },
    {
        id: 2,
        type: 'proactive',
        title: "Proactive Suggestion",
        message: "Dr. Smith has exceeded 3 hours of Pajama Time for 4 days. Suggest a mandatory off-day.",
        timestamp: "5h ago"
    },
    {
        id: 3,
        type: 'info',
        title: "Trend Alert",
        message: "ER metrics show a 15% increase in after-hours access this week.",
        timestamp: "1d ago"
    }
];
