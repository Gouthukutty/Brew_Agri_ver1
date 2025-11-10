// Mock AI plant analysis service (ported from agro-scout-ai)
export interface AnalysisResult {
    status: 'healthy' | 'diseased' | 'analyzing';
    confidence: number;
    disease?: string;
    recommendations?: string[];
    analysisTime?: number;
}

const mockDiseases = [
    {
        name: "Early Blight",
        confidence: 87,
        recommendations: [
            "Remove affected leaves immediately",
            "Apply copper-based fungicide spray",
            "Improve air circulation around plants",
            "Water at soil level to avoid wetting leaves"
        ]
    },
    {
        name: "Bacterial Spot",
        confidence: 92,
        recommendations: [
            "Remove and destroy infected plant material",
            "Apply copper hydroxide spray",
            "Avoid overhead watering",
            "Ensure proper plant spacing"
        ]
    },
    {
        name: "Leaf Mosaic Virus",
        confidence: 79,
        recommendations: [
            "Remove infected plants to prevent spread",
            "Control aphid populations",
            "Use virus-resistant plant varieties",
            "Disinfect gardening tools regularly"
        ]
    }
];

const healthyRecommendations = [
    "Continue current care routine",
    "Monitor for early signs of disease",
    "Maintain consistent watering schedule",
    "Ensure adequate sunlight exposure",
    "Consider regular fertilization during growing season"
];

export const analyzeImage = async (file: File): Promise<AnalysisResult> => {
    // Simulate analysis time
    await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 1500));

    // Mock analysis based on image characteristics
    const isHealthy = Math.random() > 0.4; // 60% chance of healthy

    if (isHealthy) {
        return {
            status: 'healthy',
            confidence: Math.floor(85 + Math.random() * 15), // 85-100%
            recommendations: healthyRecommendations,
            analysisTime: 2.1 + Math.random() * 0.8
        };
    } else {
        const disease = mockDiseases[Math.floor(Math.random() * mockDiseases.length)];
        return {
            status: 'diseased',
            confidence: disease.confidence,
            disease: disease.name,
            recommendations: disease.recommendations,
            analysisTime: 2.3 + Math.random() * 1.2
        };
    }
};
