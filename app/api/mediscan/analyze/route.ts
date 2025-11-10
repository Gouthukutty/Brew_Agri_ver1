import { NextRequest, NextResponse } from "next/server";

const mockAnalysisResponse = {
  "plantType": "generic",
  "healthStatus": "diseased",
  "confidence": 0.87,
  "diseases": [
    {
      "name": "Leaf Blight",
      "severity": "medium",
      "description": "Brown irregular spots observed on leaf surface, indicating fungal infection.",
      "treatment": "Spray fungicide containing Mancozeb or Copper Oxychloride. Avoid water stagnation."
    }
  ],
  "nutrients": {
    "nitrogen": "low",
    "phosphorus": "optimal",
    "potassium": "low",
    "otherDeficiencies": "Possible calcium deficiency"
  },
  "overallRecommendations": [
    "Remove infected leaves to prevent spread.",
    "Improve air circulation around plants.",
    "Apply organic compost with balanced NPK ratio."
  ]
};

export async function POST(req: NextRequest) {
  try {
    const data = await req.formData();
    const image = data.get("image") as File;
    const plantType = data.get("plantType") as string;

    if (!image) {
      return NextResponse.json(
        { error: "No image file provided" },
        { status: 400 }
      );
    }

    // Return the mock response instead of actual analysis
    return NextResponse.json(mockAnalysisResponse);

  } catch (error: any) {
    console.error("Error processing request:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
