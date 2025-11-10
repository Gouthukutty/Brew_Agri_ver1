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
var react_1 = require("react");
var lucide_react_1 = require("lucide-react");
var button_1 = require("@/components/ui/button");
var card_1 = require("@/components/ui/card");
var sonner_1 = require("sonner");
var upload_zone_1 = require("@/components/upload-zone");
var analysis_results_1 = require("@/components/analysis-results");
var AgroScoutIndex = function () {
    var _a = react_1.useState(null), selectedFile = _a[0], setSelectedFile = _a[1];
    var _b = react_1.useState(null), analysisResult = _b[0], setAnalysisResult = _b[1];
    var _c = react_1.useState(false), isAnalyzing = _c[0], setIsAnalyzing = _c[1];
    var handleFileSelect = function (file) {
        setSelectedFile(file);
        setAnalysisResult(null);
        sonner_1.toast.success("🌿 Image uploaded successfully!");
    };
    var handleAnalyze = function () { return __awaiter(void 0, void 0, void 0, function () {
        var formData, response, result, error_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!selectedFile) {
                        sonner_1.toast.error("Please upload an image first!");
                        return [2 /*return*/];
                    }
                    setIsAnalyzing(true);
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 4, 5, 6]);
                    formData = new FormData();
                    formData.append("image", selectedFile);
                    formData.append("plantType", "coffee");
                    return [4 /*yield*/, fetch("/api/mediscan/analyze", {
                            method: "POST",
                            body: formData
                        })];
                case 2:
                    response = _a.sent();
                    if (!response.ok) {
                        throw new Error("Analysis failed");
                    }
                    return [4 /*yield*/, response.json()];
                case 3:
                    result = _a.sent();
                    setAnalysisResult(result);
                    if (result.diseases.length === 0) {
                        sonner_1.toast.success("✅ Your plant looks healthy!");
                    }
                    else {
                        sonner_1.toast.error("⚠️ Disease detected. Check recommendations below.");
                    }
                    return [3 /*break*/, 6];
                case 4:
                    error_1 = _a.sent();
                    sonner_1.toast.error("Analysis failed. Please try again.");
                    setAnalysisResult(null);
                    return [3 /*break*/, 6];
                case 5:
                    setIsAnalyzing(false);
                    return [7 /*endfinally*/];
                case 6: return [2 /*return*/];
            }
        });
    }); };
    return (react_1["default"].createElement("div", { className: "min-h-screen bg-gradient-to-b from-green-50 via-white to-white text-foreground" },
        react_1["default"].createElement("section", { className: "bg-green-800 text-white py-20 text-center shadow-md" },
            react_1["default"].createElement("div", { className: "container mx-auto px-4" },
                react_1["default"].createElement("h1", { className: "text-5xl font-extrabold tracking-tight mb-3" }, "\uD83C\uDF31 AI Plant Health Detector"),
                react_1["default"].createElement("p", { className: "text-lg opacity-90" }, "Upload your plant image to detect diseases and get instant care advice."))),
        react_1["default"].createElement("section", { className: "container mx-auto px-4 py-16" },
            react_1["default"].createElement("div", { className: "grid lg:grid-cols-2 gap-10 items-start" },
                react_1["default"].createElement(card_1.Card, { className: "shadow-xl border border-green-100 hover:shadow-2xl transition-all duration-300" },
                    react_1["default"].createElement(card_1.CardHeader, { className: "bg-gradient-to-r from-green-700 to-green-600 text-white rounded-t-xl" },
                        react_1["default"].createElement(card_1.CardTitle, { className: "flex items-center gap-2 text-lg font-semibold" },
                            react_1["default"].createElement(lucide_react_1.Leaf, { className: "w-5 h-5" }),
                            "Upload Plant Image")),
                    react_1["default"].createElement(card_1.CardContent, { className: "py-6" },
                        react_1["default"].createElement(upload_zone_1["default"], { selectedFile: selectedFile, onFileSelect: handleFileSelect }),
                        selectedFile && (react_1["default"].createElement(button_1.Button, { onClick: handleAnalyze, disabled: isAnalyzing, className: "w-full mt-6 bg-gradient-to-r from-green-600 to-emerald-500 text-white font-semibold shadow-md hover:shadow-lg transition" }, isAnalyzing ? "Analyzing..." : "Analyze Plant Health")))),
                react_1["default"].createElement(card_1.Card, { className: "shadow-xl border border-green-100 hover:shadow-2xl transition-all duration-300" },
                    react_1["default"].createElement(card_1.CardHeader, { className: "bg-gradient-to-r from-green-700 to-green-600 text-white rounded-t-xl" },
                        react_1["default"].createElement(card_1.CardTitle, { className: "flex items-center gap-2 text-lg font-semibold" },
                            react_1["default"].createElement(lucide_react_1.Microscope, { className: "w-5 h-5" }),
                            "Analysis Results")),
                    react_1["default"].createElement(card_1.CardContent, { className: "py-6" }, analysisResult ? (react_1["default"].createElement(analysis_results_1.AnalysisResults, { result: analysisResult })) : (react_1["default"].createElement("div", { className: "flex flex-col items-center justify-center h-48 text-center text-muted-foreground" },
                        react_1["default"].createElement(lucide_react_1.Microscope, { className: "h-10 w-10 mb-3 opacity-50" }),
                        react_1["default"].createElement("p", null, "Upload an image to get started."))))))),
        react_1["default"].createElement("footer", { className: "text-center py-6 text-sm text-muted-foreground border-t mt-8" }, "Built with \u2764\uFE0F using Next.js + Tailwind + AI")));
};
exports["default"] = AgroScoutIndex;
