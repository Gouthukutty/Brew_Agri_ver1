"use client"

import AgroScoutIndex from "@/components/agro-scout-index";
import { PageShell } from "@/components/page-shell";

export default function MediscanPage() {
  return (
    <PageShell>
      <AgroScoutIndex />
    </PageShell>
  );

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setAnalysisResult(null);
    toast.success("Image uploaded successfully!");
  };

  const handleClearFile = () => {
    setSelectedFile(null);
    setAnalysisResult(null);
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    setIsAnalyzing(true);
    setAnalysisResult({ status: 'analyzing', confidence: 0 });

    try {
      const result = await analyzeImage(selectedFile);
      setAnalysisResult(result);

      if (result.status === 'healthy') {
        toast.success("Great news! Your plant appears healthy.");
      } else {
        toast.error("Disease detected. Check recommendations below.");
      }
    } catch (error) {
      toast.error("Analysis failed. Please try again.");
      setAnalysisResult(null);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-hero text-primary-foreground">
        <div className="relative container mx-auto px-4 py-24">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-full bg-primary-foreground/10">
                <Leaf className="h-12 w-12" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              AI Plant Health Detector
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Advanced deep learning technology to instantly detect plant diseases
              and provide expert recommendations for healthy growth.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <div className="text-center">
                <Microscope className="h-8 w-8 mx-auto mb-3" />
                <h3 className="font-semibold mb-2">AI-Powered Analysis</h3>
                <p className="text-sm opacity-80">Advanced MobileNet neural network for accurate disease detection</p>
              </div>
              <div className="text-center">
                <Zap className="h-8 w-8 mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Instant Results</h3>
                <p className="text-sm opacity-80">Get plant health analysis in seconds with confidence scores</p>
              </div>
              <div className="text-center">
                <Shield className="h-8 w-8 mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Expert Recommendations</h3>
                <p className="text-sm opacity-80">Receive personalized treatment and prevention advice</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Analysis Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Upload Your Plant Image</h2>
            <p className="text-lg text-muted-foreground">
              Get instant AI-powered plant health analysis
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Upload Zone */}
            <Card className="shadow-botanical">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Leaf className="h-5 w-5 text-primary mr-2" />
                  Image Upload
                </CardTitle>
              </CardHeader>
              <CardContent>
                <UploadZone
                  selectedFile={selectedFile}
                  onFileSelect={handleFileSelect}
                  className="mb-6"
                />

                {selectedFile && !analysisResult && (
                  <Button
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    className="w-full bg-gradient-primary shadow-success"
                    size="lg"
                  >
                    {isAnalyzing ? "Analyzing..." : "Analyze Plant Health"}
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Results */}
            <div>
              {analysisResult ? (
                <AnalysisResults result={analysisResult} />
              ) : (
                <Card className="bg-gradient-card shadow-botanical">
                  <CardContent className="p-8 text-center">
                    <Microscope className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                    <h3 className="text-lg font-semibold mb-2">Ready for Analysis</h3>
                    <p className="text-muted-foreground">
                      Upload a plant image to get started with AI health detection
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
