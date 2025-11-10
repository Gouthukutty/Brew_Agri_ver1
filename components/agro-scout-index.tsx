"use client";

import React, { useState } from "react";
import { Microscope, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { analyzeImage } from "@/lib/plant-analysis";
import UploadZone from "@/components/upload-zone";
import { AnalysisResults } from "@/components/analysis-results";

interface AnalysisResult {
    plantType: string;
    healthStatus: string;
    confidence: number;
    diseases: Array<{
        name: string;
        severity: string;
        description: string;
        treatment: string;
    }>;
    nutrients: {
        nitrogen: string;
        phosphorus: string;
        potassium: string;
        otherDeficiencies: string;
    };
    overallRecommendations: string[];
}

const AgroScoutIndex = () => {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    const handleFileSelect = (file: File) => {
        setSelectedFile(file);
        setAnalysisResult(null);
        toast.success("🌿 Image uploaded successfully!");
    };

    const handleAnalyze = async () => {
        if (!selectedFile) {
            toast.error("Please upload an image first!");
            return;
        }

        setIsAnalyzing(true);

        try {
            const formData = new FormData();
            formData.append("image", selectedFile);
            formData.append("plantType", "coffee");

            const response = await fetch("/api/mediscan/analyze", {
                method: "POST",
                body: formData
            });

            if (!response.ok) {
                throw new Error("Analysis failed");
            }

            const result = await response.json();
            setAnalysisResult(result);

            if (result.diseases.length === 0) {
                toast.success("✅ Your plant looks healthy!");
            } else {
                toast.error("⚠️ Disease detected. Check recommendations below.");
            }
        } catch (error) {
            toast.error("Analysis failed. Please try again.");
            setAnalysisResult(null);
        } finally {
            setIsAnalyzing(false);
        }
    }; return (
        <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-white text-foreground">
            {/* Hero Section */}
            <section className="bg-green-800 text-white py-20 text-center shadow-md">
                <div className="container mx-auto px-4">
                    <h1 className="text-5xl font-extrabold tracking-tight mb-3">
                        🌱 AI Plant Health Detector
                    </h1>
                    <p className="text-lg opacity-90">
                        Upload your plant image to detect diseases and get instant care advice.
                    </p>
                </div>
            </section>

            {/* Main Section */}
            <section className="container mx-auto px-4 py-16">
                <div className="grid lg:grid-cols-2 gap-10 items-start">
                    {/* Upload Zone */}
                    <Card className="shadow-xl border border-green-100 hover:shadow-2xl transition-all duration-300">
                        <CardHeader className="bg-gradient-to-r from-green-700 to-green-600 text-white rounded-t-xl">
                            <CardTitle className="flex items-center gap-2 text-lg font-semibold">
                                <Leaf className="w-5 h-5" />
                                Upload Plant Image
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="py-6">
                            <UploadZone
                                selectedFile={selectedFile}
                                onFileSelect={handleFileSelect}
                            />
                            {selectedFile && (
                                <Button
                                    onClick={handleAnalyze}
                                    disabled={isAnalyzing}
                                    className="w-full mt-6 bg-gradient-to-r from-green-600 to-emerald-500 text-white font-semibold shadow-md hover:shadow-lg transition"
                                >
                                    {isAnalyzing ? "Analyzing..." : "Analyze Plant Health"}
                                </Button>
                            )}
                        </CardContent>
                    </Card>

                    {/* Results */}
                    <Card className="shadow-xl border border-green-100 hover:shadow-2xl transition-all duration-300">
                        <CardHeader className="bg-gradient-to-r from-green-700 to-green-600 text-white rounded-t-xl">
                            <CardTitle className="flex items-center gap-2 text-lg font-semibold">
                                <Microscope className="w-5 h-5" />
                                Analysis Results
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="py-6">
                            {analysisResult ? (
                                <AnalysisResults result={analysisResult} />
                            ) : (
                                <div className="flex flex-col items-center justify-center h-48 text-center text-muted-foreground">
                                    <Microscope className="h-10 w-10 mb-3 opacity-50" />
                                    <p>Upload an image to get started.</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </section>

            {/* Footer Section */}
            <footer className="text-center py-6 text-sm text-muted-foreground border-t mt-8">
                Built with ❤️ using Next.js + Tailwind + AI
            </footer>
        </div>
    );
};

export default AgroScoutIndex;
