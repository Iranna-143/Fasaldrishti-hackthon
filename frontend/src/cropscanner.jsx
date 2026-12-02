function handleScan() {
  onScanComplete({
    crop: "Tomato",
    disease: "Early Blight",
    confidence: 87,
    scannedAt: new Date().toLocaleString(),
    weather: {
      temperature: 28,
      condition: "Partly cloudy",
      humidity: 72,
      rainChance: 40,
    },
    actions: [
      {
        title: "Inspect nearby plants",
        detail: "Check nearby leaves for similar symptoms.",
        priority: "High",
      },
    ],
  });
}