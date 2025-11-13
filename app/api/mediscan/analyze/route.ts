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

    // Try forwarding the image to a local ML inference server (Flask) if available.
    try {
      const form = new FormData();
      form.append('image', image as any);

      const mlResp = await fetch('http://localhost:5000/predict', {
        method: 'POST',
        body: form,
      });

      if (mlResp.ok) {
        const json = await mlResp.json();
        return NextResponse.json(json);
      }
    } catch (e) {
      // local ML server not available, fall back to mock response
      console.warn('Local ML server not reachable, using mock response', e);
    }

    // Fallback: return the mock response
    return NextResponse.json(mockAnalysisResponse);

  } catch (error: any) {
    console.error("Error processing request:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
