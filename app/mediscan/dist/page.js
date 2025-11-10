"use client";
"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
exports.__esModule = true;
var agro_scout_index_1 = require("@/components/agro-scout-index");
var page_shell_1 = require("@/components/page-shell");
function MediscanPage() {
    var _this = this;
    return (React.createElement(page_shell_1.PageShell, null,
        React.createElement(agro_scout_index_1["default"], null)));
    var handleFileSelect = function (file) {
        setSelectedFile(file);
        setAnalysisResult(null);
        toast.success("Image uploaded successfully!");
    };
    var handleClearFile = function () {
        setSelectedFile(null);
        setAnalysisResult(null);
    };
    var handleAnalyze = function () { return __awaiter(_this, void 0, void 0, function () {
        var result, error_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!selectedFile)
                        return [2 /*return*/];
                    setIsAnalyzing(true);
                    setAnalysisResult({ status: 'analyzing', confidence: 0 });
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, 4, 5]);
                    return [4 /*yield*/, analyzeImage(selectedFile)];
                case 2:
                    result = _a.sent();
                    setAnalysisResult(result);
                    if (result.status === 'healthy') {
                        toast.success("Great news! Your plant appears healthy.");
                    }
                    else {
                        toast.error("Disease detected. Check recommendations below.");
                    }
                    return [3 /*break*/, 5];
                case 3:
                    error_1 = _a.sent();
                    toast.error("Analysis failed. Please try again.");
                    setAnalysisResult(null);
                    return [3 /*break*/, 5];
                case 4:
                    setIsAnalyzing(false);
                    return [7 /*endfinally*/];
                case 5: return [2 /*return*/];
            }
        });
    }); };
    return (React.createElement("div", { className: "min-h-screen bg-background" },
        React.createElement("section", { className: "relative bg-gradient-hero text-primary-foreground" },
            React.createElement("div", { className: "relative container mx-auto px-4 py-24" },
                React.createElement("div", { className: "max-w-4xl mx-auto text-center" },
                    React.createElement("div", { className: "flex justify-center mb-6" },
                        React.createElement("div", { className: "p-4 rounded-full bg-primary-foreground/10" },
                            React.createElement(Leaf, { className: "h-12 w-12" }))),
                    React.createElement("h1", { className: "text-4xl md:text-6xl font-bold mb-6" }, "AI Plant Health Detector"),
                    React.createElement("p", { className: "text-xl md:text-2xl mb-8 opacity-90" }, "Advanced deep learning technology to instantly detect plant diseases and provide expert recommendations for healthy growth."),
                    React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6 mt-12" },
                        React.createElement("div", { className: "text-center" },
                            React.createElement(Microscope, { className: "h-8 w-8 mx-auto mb-3" }),
                            React.createElement("h3", { className: "font-semibold mb-2" }, "AI-Powered Analysis"),
                            React.createElement("p", { className: "text-sm opacity-80" }, "Advanced MobileNet neural network for accurate disease detection")),
                        React.createElement("div", { className: "text-center" },
                            React.createElement(Zap, { className: "h-8 w-8 mx-auto mb-3" }),
                            React.createElement("h3", { className: "font-semibold mb-2" }, "Instant Results"),
                            React.createElement("p", { className: "text-sm opacity-80" }, "Get plant health analysis in seconds with confidence scores")),
                        React.createElement("div", { className: "text-center" },
                            React.createElement(Shield, { className: "h-8 w-8 mx-auto mb-3" }),
                            React.createElement("h3", { className: "font-semibold mb-2" }, "Expert Recommendations"),
                            React.createElement("p", { className: "text-sm opacity-80" }, "Receive personalized treatment and prevention advice")))))),
        React.createElement("section", { className: "container mx-auto px-4 py-16" },
            React.createElement("div", { className: "max-w-6xl mx-auto" },
                React.createElement("div", { className: "text-center mb-12" },
                    React.createElement("h2", { className: "text-3xl font-bold mb-4" }, "Upload Your Plant Image"),
                    React.createElement("p", { className: "text-lg text-muted-foreground" }, "Get instant AI-powered plant health analysis")),
                React.createElement("div", { className: "grid lg:grid-cols-2 gap-8" },
                    React.createElement(Card, { className: "shadow-botanical" },
                        React.createElement(CardHeader, null,
                            React.createElement(CardTitle, { className: "flex items-center" },
                                React.createElement(Leaf, { className: "h-5 w-5 text-primary mr-2" }),
                                "Image Upload")),
                        React.createElement(CardContent, null,
                            React.createElement(UploadZone, { selectedFile: selectedFile, onFileSelect: handleFileSelect, className: "mb-6" }),
                            selectedFile && !analysisResult && (React.createElement(Button, { onClick: handleAnalyze, disabled: isAnalyzing, className: "w-full bg-gradient-primary shadow-success", size: "lg" }, isAnalyzing ? "Analyzing..." : "Analyze Plant Health")))),
                    React.createElement("div", null, analysisResult ? (React.createElement(AnalysisResults, { result: analysisResult })) : (React.createElement(Card, { className: "bg-gradient-card shadow-botanical" },
                        React.createElement(CardContent, { className: "p-8 text-center" },
                            React.createElement(Microscope, { className: "h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" }),
                            React.createElement("h3", { className: "text-lg font-semibold mb-2" }, "Ready for Analysis"),
                            React.createElement("p", { className: "text-muted-foreground" }, "Upload a plant image to get started with AI health detection"))))))))));
}
exports["default"] = MediscanPage;
