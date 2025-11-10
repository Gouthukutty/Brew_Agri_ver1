import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle } from "lucide-react";

interface Disease {
    name: string;
    severity: string;
    description: string;
    treatment: string;
}

interface AnalysisResult {
    plantType: string;
    healthStatus: string;
    confidence: number;
    diseases: Disease[];
    nutrients: {
        nitrogen: string;
        phosphorus: string;
        potassium: string;
        otherDeficiencies: string;
    };
    overallRecommendations: string[];
}

interface AnalysisResultsProps {
    result: AnalysisResult;
}

export const AnalysisResults = ({ result }: AnalysisResultsProps) => {
    const isHealthy = result.diseases.length === 0;

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
                {isHealthy ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                ) : (
                    <AlertTriangle className="w-5 h-5 text-yellow-500" />
                )}
                <Badge variant={isHealthy ? "outline" : "destructive"}>
                    {(result.confidence * 100).toFixed(1)}% Confidence
                </Badge>
            </div>

            {/* Plant Type & Health Status */}
            <div>
                <h3 className="font-semibold mb-2">Plant Analysis</h3>
                <p>Type: {result.plantType}</p>
                <p>Health Status: {result.healthStatus}</p>
            </div>

            {/* Diseases */}
            {result.diseases.length > 0 && (
                <div>
                    <h3 className="font-semibold mb-2">Detected Issues</h3>
                    <div className="space-y-4">
                        {result.diseases.map((disease, idx) => (
                            <Card key={idx} className="p-4 bg-muted/50">
                                <h4 className="font-medium mb-1">{disease.name}</h4>
                                <Badge className="mb-2">{disease.severity}</Badge>
                                <p className="text-sm mb-2">{disease.description}</p>
                                <p className="text-sm"><strong>Treatment:</strong> {disease.treatment}</p>
                            </Card>
                        ))}
                    </div>
                </div>
            )}

            {/* Nutrients */}
            <div>
                <h3 className="font-semibold mb-2">Nutrient Levels</h3>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <p className="text-sm">Nitrogen: {result.nutrients.nitrogen}</p>
                        <p className="text-sm">Phosphorus: {result.nutrients.phosphorus}</p>
                    </div>
                    <div>
                        <p className="text-sm">Potassium: {result.nutrients.potassium}</p>
                        <p className="text-sm">Other Issues: {result.nutrients.otherDeficiencies}</p>
                    </div>
                </div>
            </div>

            {/* Recommendations */}
            <div>
                <h3 className="font-semibold mb-2">Recommendations</h3>
                <ul className="list-disc pl-5 space-y-1">
                    {result.overallRecommendations.map((rec, idx) => (
                        <li key={idx} className="text-sm">{rec}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
};