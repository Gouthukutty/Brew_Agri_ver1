import React, { useState } from "react";
import { Microscope, Leaf, Upload, CheckCircle, AlertTriangle, Droplets } from "lucide-react";

const AgroScoutIndex = () => {
    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [analysisResult, setAnalysisResult] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    const handleFileSelect = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            setSelectedFile(file);
            setAnalysisResult(null);

            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewUrl(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleAnalyze = async () => {
        if (!selectedFile) {
            alert("Please upload an image first!");
            return;
        }

        setIsAnalyzing(true);

        try {
            // Send the file to our internal Next.js API which forwards to local ML server
            const formData = new FormData();
            formData.append('image', selectedFile);
            formData.append('plantType', 'coffee');

            const resp = await fetch('/api/mediscan/analyze', {
                method: 'POST',
                body: formData,
            });

            if (!resp.ok) {
                throw new Error('Analysis request failed');
            }

            const result = await resp.json();
            setAnalysisResult(result);
        } catch (error) {
            console.error('Analysis error:', error);
            alert('Analysis failed. Please try again.');
            setAnalysisResult(null);
        } finally {
            setIsAnalyzing(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-white">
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
                    <div className="bg-white shadow-xl border border-green-100 hover:shadow-2xl transition-all duration-300 rounded-xl overflow-hidden">
                        <div className="bg-gradient-to-r from-green-700 to-green-600 text-white p-4">
                            <h2 className="flex items-center gap-2 text-lg font-semibold">
                                <Leaf className="w-5 h-5" />
                                Upload Plant Image
                            </h2>
                        </div>
                        <div className="p-6">
                            <div className="border-2 border-dashed border-green-300 rounded-lg p-8 text-center hover:border-green-500 transition-colors">
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileSelect}
                                    className="hidden"
                                    id="file-upload"
                                />
                                <label htmlFor="file-upload" className="cursor-pointer">
                                    {previewUrl ? (
                                        <div>
                                            <img src={previewUrl} alt="Preview" className="max-h-64 mx-auto rounded-lg mb-4" />
                                            <p className="text-green-700 font-medium">Click to change image</p>
                                        </div>
                                    ) : (
                                        <div>
                                            <Upload className="w-12 h-12 mx-auto mb-4 text-green-600" />
                                            <p className="text-lg font-medium text-gray-700 mb-2">
                                                Click to upload or drag and drop
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                PNG, JPG up to 10MB
                                            </p>
                                        </div>
                                    )}
                                </label>
                            </div>

                            {selectedFile && (
                                <button
                                    onClick={handleAnalyze}
                                    disabled={isAnalyzing}
                                    className="w-full mt-6 bg-gradient-to-r from-green-600 to-emerald-500 text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isAnalyzing ? "Analyzing..." : "Analyze Plant Health"}
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Results */}
                    <div className="bg-white shadow-xl border border-green-100 hover:shadow-2xl transition-all duration-300 rounded-xl overflow-hidden">
                        <div className="bg-gradient-to-r from-green-700 to-green-600 text-white p-4">
                            <h2 className="flex items-center gap-2 text-lg font-semibold">
                                <Microscope className="w-5 h-5" />
                                Analysis Results
                            </h2>
                        </div>
                        <div className="p-6">
                            {analysisResult ? (
                                <div className="space-y-6">
                                    {/* Plant Type & Status */}
                                    <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                                        <div>
                                            <h3 className="font-semibold text-lg text-gray-800">
                                                {analysisResult.plantType}
                                            </h3>
                                            <p className="text-sm text-gray-600">
                                                Confidence: {typeof analysisResult.confidence === 'number' ? (analysisResult.confidence > 1 ? analysisResult.confidence : (analysisResult.confidence * 100).toFixed(1)) : analysisResult.confidence}%
                                            </p>
                                        </div>
                                        <div className={`px-4 py-2 rounded-full font-semibold ${analysisResult.healthStatus === 'Healthy'
                                            ? 'bg-green-100 text-green-800'
                                            : analysisResult.healthStatus === 'Unhealthy'
                                                ? 'bg-yellow-100 text-yellow-800'
                                                : 'bg-red-100 text-red-800'
                                            }`}>
                                            {analysisResult.healthStatus}
                                        </div>
                                    </div>

                                    {/* Diseases */}
                                    {analysisResult.diseases.length > 0 && (
                                        <div>
                                            <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                                                <AlertTriangle className="w-5 h-5 text-red-600" />
                                                Detected Issues
                                            </h4>
                                            <div className="space-y-3">
                                                {analysisResult.diseases.map((disease, idx) => (
                                                    <div key={idx} className="border border-gray-200 rounded-lg p-4">
                                                        <div className="flex items-center justify-between mb-2">
                                                            <h5 className="font-semibold text-gray-800">{disease.name}</h5>
                                                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${disease.severity === 'Low'
                                                                ? 'bg-yellow-100 text-yellow-800'
                                                                : disease.severity === 'Medium'
                                                                    ? 'bg-orange-100 text-orange-800'
                                                                    : 'bg-red-100 text-red-800'
                                                                }`}>
                                                                {disease.severity}
                                                            </span>
                                                        </div>
                                                        <p className="text-sm text-gray-600 mb-2">{disease.description}</p>
                                                        <p className="text-sm text-green-700">
                                                            <strong>Treatment:</strong> {disease.treatment}
                                                        </p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Nutrients */}
                                    <div>
                                        <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                                            <Droplets className="w-5 h-5 text-blue-600" />
                                            Nutrient Status
                                        </h4>
                                        <div className="grid grid-cols-3 gap-3">
                                            <div className="text-center p-3 bg-gray-50 rounded-lg">
                                                <p className="text-xs text-gray-500 mb-1">Nitrogen</p>
                                                <p className="font-semibold text-gray-800">{analysisResult.nutrients.nitrogen}</p>
                                            </div>
                                            <div className="text-center p-3 bg-gray-50 rounded-lg">
                                                <p className="text-xs text-gray-500 mb-1">Phosphorus</p>
                                                <p className="font-semibold text-gray-800">{analysisResult.nutrients.phosphorus}</p>
                                            </div>
                                            <div className="text-center p-3 bg-gray-50 rounded-lg">
                                                <p className="text-xs text-gray-500 mb-1">Potassium</p>
                                                <p className="font-semibold text-gray-800">{analysisResult.nutrients.potassium}</p>
                                            </div>
                                        </div>
                                        {analysisResult.nutrients.otherDeficiencies && (
                                            <p className="text-sm text-gray-600 mt-2">
                                                {analysisResult.nutrients.otherDeficiencies}
                                            </p>
                                        )}
                                    </div>

                                    {/* Recommendations */}
                                    <div>
                                        <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                                            <CheckCircle className="w-5 h-5 text-green-600" />
                                            Recommendations
                                        </h4>
                                        <ul className="space-y-2">
                                            {analysisResult.overallRecommendations.map((rec, idx) => (
                                                <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                                                    <span className="text-green-600 mt-0.5">•</span>
                                                    <span>{rec}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center h-64 text-center text-gray-500">
                                    <Microscope className="h-12 w-12 mb-4 opacity-50" />
                                    <p className="text-lg">Upload an image to get started</p>
                                    <p className="text-sm mt-2">Get instant AI-powered plant health analysis</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="text-center py-6 text-sm text-gray-500 border-t mt-8">
                Built with ❤️ for Coffee Plant Health (local ML model)
            </footer>
        </div>
    );
};

export default AgroScoutIndex;