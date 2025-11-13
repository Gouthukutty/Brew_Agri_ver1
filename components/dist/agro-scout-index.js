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
var react_1 = require("react");
var lucide_react_1 = require("lucide-react");
var AgroScoutIndex = function () {
    var _a = react_1.useState(null), selectedFile = _a[0], setSelectedFile = _a[1];
    var _b = react_1.useState(null), previewUrl = _b[0], setPreviewUrl = _b[1];
    var _c = react_1.useState(null), analysisResult = _c[0], setAnalysisResult = _c[1];
    var _d = react_1.useState(false), isAnalyzing = _d[0], setIsAnalyzing = _d[1];
    var handleFileSelect = function (e) {
        var _a;
        var file = (_a = e.target.files) === null || _a === void 0 ? void 0 : _a[0];
        if (file) {
            setSelectedFile(file);
            setAnalysisResult(null);
            var reader_1 = new FileReader();
            reader_1.onloadend = function () {
                setPreviewUrl(reader_1.result);
            };
            reader_1.readAsDataURL(file);
        }
    };
    var handleAnalyze = function () { return __awaiter(void 0, void 0, void 0, function () {
        var formData, resp, result, error_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!selectedFile) {
                        alert("Please upload an image first!");
                        return [2 /*return*/];
                    }
                    setIsAnalyzing(true);
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 4, 5, 6]);
                    formData = new FormData();
                    formData.append('image', selectedFile);
                    formData.append('plantType', 'coffee');
                    return [4 /*yield*/, fetch('/api/mediscan/analyze', {
                            method: 'POST',
                            body: formData
                        })];
                case 2:
                    resp = _a.sent();
                    if (!resp.ok) {
                        throw new Error('Analysis request failed');
                    }
                    return [4 /*yield*/, resp.json()];
                case 3:
                    result = _a.sent();
                    setAnalysisResult(result);
                    return [3 /*break*/, 6];
                case 4:
                    error_1 = _a.sent();
                    console.error('Analysis error:', error_1);
                    alert('Analysis failed. Please try again.');
                    setAnalysisResult(null);
                    return [3 /*break*/, 6];
                case 5:
                    setIsAnalyzing(false);
                    return [7 /*endfinally*/];
                case 6: return [2 /*return*/];
            }
        });
    }); };
    return (react_1["default"].createElement("div", { className: "min-h-screen bg-gradient-to-b from-green-50 via-white to-white" },
        react_1["default"].createElement("section", { className: "bg-green-800 text-white py-20 text-center shadow-md" },
            react_1["default"].createElement("div", { className: "container mx-auto px-4" },
                react_1["default"].createElement("h1", { className: "text-5xl font-extrabold tracking-tight mb-3" }, "\uD83C\uDF31 AI Plant Health Detector"),
                react_1["default"].createElement("p", { className: "text-lg opacity-90" }, "Upload your plant image to detect diseases and get instant care advice."))),
        react_1["default"].createElement("section", { className: "container mx-auto px-4 py-16" },
            react_1["default"].createElement("div", { className: "grid lg:grid-cols-2 gap-10 items-start" },
                react_1["default"].createElement("div", { className: "bg-white shadow-xl border border-green-100 hover:shadow-2xl transition-all duration-300 rounded-xl overflow-hidden" },
                    react_1["default"].createElement("div", { className: "bg-gradient-to-r from-green-700 to-green-600 text-white p-4" },
                        react_1["default"].createElement("h2", { className: "flex items-center gap-2 text-lg font-semibold" },
                            react_1["default"].createElement(lucide_react_1.Leaf, { className: "w-5 h-5" }),
                            "Upload Plant Image")),
                    react_1["default"].createElement("div", { className: "p-6" },
                        react_1["default"].createElement("div", { className: "border-2 border-dashed border-green-300 rounded-lg p-8 text-center hover:border-green-500 transition-colors" },
                            react_1["default"].createElement("input", { type: "file", accept: "image/*", onChange: handleFileSelect, className: "hidden", id: "file-upload" }),
                            react_1["default"].createElement("label", { htmlFor: "file-upload", className: "cursor-pointer" }, previewUrl ? (react_1["default"].createElement("div", null,
                                react_1["default"].createElement("img", { src: previewUrl, alt: "Preview", className: "max-h-64 mx-auto rounded-lg mb-4" }),
                                react_1["default"].createElement("p", { className: "text-green-700 font-medium" }, "Click to change image"))) : (react_1["default"].createElement("div", null,
                                react_1["default"].createElement(lucide_react_1.Upload, { className: "w-12 h-12 mx-auto mb-4 text-green-600" }),
                                react_1["default"].createElement("p", { className: "text-lg font-medium text-gray-700 mb-2" }, "Click to upload or drag and drop"),
                                react_1["default"].createElement("p", { className: "text-sm text-gray-500" }, "PNG, JPG up to 10MB"))))),
                        selectedFile && (react_1["default"].createElement("button", { onClick: handleAnalyze, disabled: isAnalyzing, className: "w-full mt-6 bg-gradient-to-r from-green-600 to-emerald-500 text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed" }, isAnalyzing ? "Analyzing..." : "Analyze Plant Health")))),
                react_1["default"].createElement("div", { className: "bg-white shadow-xl border border-green-100 hover:shadow-2xl transition-all duration-300 rounded-xl overflow-hidden" },
                    react_1["default"].createElement("div", { className: "bg-gradient-to-r from-green-700 to-green-600 text-white p-4" },
                        react_1["default"].createElement("h2", { className: "flex items-center gap-2 text-lg font-semibold" },
                            react_1["default"].createElement(lucide_react_1.Microscope, { className: "w-5 h-5" }),
                            "Analysis Results")),
                    react_1["default"].createElement("div", { className: "p-6" }, analysisResult ? (react_1["default"].createElement("div", { className: "space-y-6" },
                        react_1["default"].createElement("div", { className: "flex items-center justify-between p-4 bg-green-50 rounded-lg" },
                            react_1["default"].createElement("div", null,
                                react_1["default"].createElement("h3", { className: "font-semibold text-lg text-gray-800" }, analysisResult.plantType),
                                react_1["default"].createElement("p", { className: "text-sm text-gray-600" },
                                    "Confidence: ",
                                    typeof analysisResult.confidence === 'number' ? (analysisResult.confidence > 1 ? analysisResult.confidence : (analysisResult.confidence * 100).toFixed(1)) : analysisResult.confidence,
                                    "%")),
                            react_1["default"].createElement("div", { className: "px-4 py-2 rounded-full font-semibold " + (analysisResult.healthStatus === 'Healthy'
                                    ? 'bg-green-100 text-green-800'
                                    : analysisResult.healthStatus === 'Unhealthy'
                                        ? 'bg-yellow-100 text-yellow-800'
                                        : 'bg-red-100 text-red-800') }, analysisResult.healthStatus)),
                        analysisResult.diseases.length > 0 && (react_1["default"].createElement("div", null,
                            react_1["default"].createElement("h4", { className: "font-semibold text-gray-800 mb-3 flex items-center gap-2" },
                                react_1["default"].createElement(lucide_react_1.AlertTriangle, { className: "w-5 h-5 text-red-600" }),
                                "Detected Issues"),
                            react_1["default"].createElement("div", { className: "space-y-3" }, analysisResult.diseases.map(function (disease, idx) { return (react_1["default"].createElement("div", { key: idx, className: "border border-gray-200 rounded-lg p-4" },
                                react_1["default"].createElement("div", { className: "flex items-center justify-between mb-2" },
                                    react_1["default"].createElement("h5", { className: "font-semibold text-gray-800" }, disease.name),
                                    react_1["default"].createElement("span", { className: "px-3 py-1 rounded-full text-xs font-semibold " + (disease.severity === 'Low'
                                            ? 'bg-yellow-100 text-yellow-800'
                                            : disease.severity === 'Medium'
                                                ? 'bg-orange-100 text-orange-800'
                                                : 'bg-red-100 text-red-800') }, disease.severity)),
                                react_1["default"].createElement("p", { className: "text-sm text-gray-600 mb-2" }, disease.description),
                                react_1["default"].createElement("p", { className: "text-sm text-green-700" },
                                    react_1["default"].createElement("strong", null, "Treatment:"),
                                    " ",
                                    disease.treatment))); })))),
                        react_1["default"].createElement("div", null,
                            react_1["default"].createElement("h4", { className: "font-semibold text-gray-800 mb-3 flex items-center gap-2" },
                                react_1["default"].createElement(lucide_react_1.Droplets, { className: "w-5 h-5 text-blue-600" }),
                                "Nutrient Status"),
                            react_1["default"].createElement("div", { className: "grid grid-cols-3 gap-3" },
                                react_1["default"].createElement("div", { className: "text-center p-3 bg-gray-50 rounded-lg" },
                                    react_1["default"].createElement("p", { className: "text-xs text-gray-500 mb-1" }, "Nitrogen"),
                                    react_1["default"].createElement("p", { className: "font-semibold text-gray-800" }, analysisResult.nutrients.nitrogen)),
                                react_1["default"].createElement("div", { className: "text-center p-3 bg-gray-50 rounded-lg" },
                                    react_1["default"].createElement("p", { className: "text-xs text-gray-500 mb-1" }, "Phosphorus"),
                                    react_1["default"].createElement("p", { className: "font-semibold text-gray-800" }, analysisResult.nutrients.phosphorus)),
                                react_1["default"].createElement("div", { className: "text-center p-3 bg-gray-50 rounded-lg" },
                                    react_1["default"].createElement("p", { className: "text-xs text-gray-500 mb-1" }, "Potassium"),
                                    react_1["default"].createElement("p", { className: "font-semibold text-gray-800" }, analysisResult.nutrients.potassium))),
                            analysisResult.nutrients.otherDeficiencies && (react_1["default"].createElement("p", { className: "text-sm text-gray-600 mt-2" }, analysisResult.nutrients.otherDeficiencies))),
                        react_1["default"].createElement("div", null,
                            react_1["default"].createElement("h4", { className: "font-semibold text-gray-800 mb-3 flex items-center gap-2" },
                                react_1["default"].createElement(lucide_react_1.CheckCircle, { className: "w-5 h-5 text-green-600" }),
                                "Recommendations"),
                            react_1["default"].createElement("ul", { className: "space-y-2" }, analysisResult.overallRecommendations.map(function (rec, idx) { return (react_1["default"].createElement("li", { key: idx, className: "flex items-start gap-2 text-sm text-gray-700" },
                                react_1["default"].createElement("span", { className: "text-green-600 mt-0.5" }, "\u2022"),
                                react_1["default"].createElement("span", null, rec))); }))))) : (react_1["default"].createElement("div", { className: "flex flex-col items-center justify-center h-64 text-center text-gray-500" },
                        react_1["default"].createElement(lucide_react_1.Microscope, { className: "h-12 w-12 mb-4 opacity-50" }),
                        react_1["default"].createElement("p", { className: "text-lg" }, "Upload an image to get started"),
                        react_1["default"].createElement("p", { className: "text-sm mt-2" }, "Get instant AI-powered plant health analysis"))))))),
        react_1["default"].createElement("footer", { className: "text-center py-6 text-sm text-gray-500 border-t mt-8" }, "Built with \u2764\uFE0F for Coffee Plant Health (local ML model)")));
};
exports["default"] = AgroScoutIndex;
