export const humanStateData = {
  currentState: {
    mood: 78,
    energy: 65,
    focus: 82,
    stress: 35,
    socialBattery: 72,
    lastUpdated: "2 min ago",
  },
  emotionalTimeline: [
    { day: "Mon", positive: 72, negative: 28, neutral: 50 },
    { day: "Tue", positive: 68, negative: 32, neutral: 55 },
    { day: "Wed", positive: 75, negative: 25, neutral: 60 },
    { day: "Thu", positive: 65, negative: 35, neutral: 52 },
    { day: "Fri", positive: 82, negative: 18, neutral: 65 },
    { day: "Sat", positive: 88, negative: 12, neutral: 70 },
    { day: "Sun", positive: 85, negative: 15, neutral: 68 },
  ],
  energyDistribution: [
    { time: "6AM", level: 45 },
    { time: "9AM", level: 78 },
    { time: "12PM", level: 92 },
    { time: "3PM", level: 68 },
    { time: "6PM", level: 55 },
    { time: "9PM", level: 40 },
    { time: "12AM", level: 25 },
  ],
  cognitiveMetrics: {
    memoryRetention: 87,
    decisionSpeed: 73,
    creativeThinking: 91,
    analyticalAbility: 79,
    adaptability: 85,
  },
  behaviorPatterns: [
    {
      id: 1,
      pattern: "Deep Work Peak",
      description: "Your most productive hours are between 10 AM - 2 PM",
      trend: "+12%",
      isPositive: true,
    },
    {
      id: 2,
      pattern: "Social Recharge",
      description: "You need solitude after 3+ hours of meetings",
      trend: "Stable",
      isPositive: true,
    },
    {
      id: 3,
      pattern: "Creative Surge",
      description: "Creative output peaks during evening hours",
      trend: "+8%",
      isPositive: true,
    },
  ],
  aiInsights: [
    {
      id: 1,
      type: "prediction",
      message: "Based on your patterns, expect a productivity dip around 3 PM today. Consider scheduling a break.",
      confidence: 89,
      timestamp: "10 min ago",
    },
    {
      id: 2,
      type: "insight",
      message: "Your sleep quality improved 23% this week, correlating with higher morning focus scores.",
      confidence: 94,
      timestamp: "1 hour ago",
    },
    {
      id: 3,
      type: "recommendation",
      message: "Try the 20-20-20 rule during deep work sessions to reduce eye strain by 40%.",
      confidence: 82,
      timestamp: "2 hours ago",
    },
  ],
  futurePredictions: {
    productivityTomorrow: 78,
    energyTomorrow: 72,
    moodTrend: "Positive",
    optimalActivities: ["Creative Work", "Strategic Planning", "Collaboration"],
  },
  humanDesign: {
    type: "Generator",
    authority: "Sacral",
    strategy: "To Respond",
    centers: {
      defined: ["Root", "Sacral", "Spleen", "Solar Plexus"],
      undefined: ["Head", "Ajna", "Throat", "Heart", "G Center", "Sacral"],
    },
  },
};

export const sidebarItems = [
  { id: "overview", label: "Overview", icon: "LayoutDashboard", isActive: true },
  { id: "analytics", label: "Analytics", icon: "BarChart3", isActive: false },
  { id: "patterns", label: "Patterns", icon: "Activity", isActive: false },
  { id: "insights", label: "Insights", icon: "Brain", isActive: false },
  { id: "prediction", label: "Prediction", icon: "TrendingUp", isActive: false },
  { id: "settings", label: "Settings", icon: "Settings", isActive: false },
];

export const topBarStats = {
  user: {
    name: "Alex Chen",
    avatar: "AC",
    status: "Online",
  },
  systemStatus: "All Systems Operational",
  lastSync: "Just now",
};
