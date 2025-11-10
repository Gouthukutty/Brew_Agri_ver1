import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: NextRequest) {
    try {
        const data = await req.formData();
        const file = data.get("image") as File;
        const plantType = data.get("plantType") as string;

        if (!file) {
            return NextResponse.json(
                { error: "No image file provided" },
                { status: 400 }
            );
        }

        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        const response = await openai.chat.completions.create({
            model: "gpt-4-vision-preview",
            messages: [
                {
                    role: "system",
                    content: `You are a plant disease detection expert. Analyze the image and provide detailed information about:
          1. Plant type confirmation (is it really ${plantType}?)
          2. Overall plant health (healthy, warning, or critical)
          3. Any visible diseases, their severity (low, medium, high), and treatment recommendations
          4. Nutrient deficiencies if visible
          5. Overall recommendations for better plant health
          
          Format your response as JSON with the following structure:
          {
            "plantType": "string",
            "healthStatus": "healthy" | "warning" | "critical",
            "healthPercentage": number,
            "diseases": [
              {
                "name": "string",
                "severity": "low" | "medium" | "high",
                "description": "string",
                "treatment": "string"
              }
            ],
            "nutrients": {
              "deficiency1": "description",
              "deficiency2": "description"
            },
            "overallRecommendations": ["string"]
          }`
                },
                {
                    role: "user",
                    content: [
                        {
                            type: "image",
                            image_url: {
                                data_url: `data:${file.type};base64,${buffer.toString("base64")}`,
                            },
                        },
                    ],
                },
            ],
            max_tokens: 1000,
        });

        const result = response.choices[0].message.content;
        return NextResponse.json(JSON.parse(result));
    } catch (error: any) {
        console.error("Error processing request:", error);
        return NextResponse.json(
            { error: error.message || "Internal server error" },
            { status: 500 }
        );
    }
}