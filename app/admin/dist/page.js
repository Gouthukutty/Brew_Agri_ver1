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
var card_1 = require("@/components/ui/card");
var button_1 = require("@/components/ui/button");
var page_shell_1 = require("@/components/page-shell");
var lucide_react_1 = require("lucide-react");
var link_1 = require("next/link");
function AdminPage() {
    var _this = this;
    var _a = react_1.useState(false), isUploading = _a[0], setIsUploading = _a[1];
    var _b = react_1.useState({ type: null, message: "" }), uploadStatus = _b[0], setUploadStatus = _b[1];
    var _c = react_1.useState([]), extractedRates = _c[0], setExtractedRates = _c[1];
    var _d = react_1.useState(false), isProcessing = _d[0], setIsProcessing = _d[1];
    var _e = react_1.useState(null), lastUpdateTime = _e[0], setLastUpdateTime = _e[1];
    var _f = react_1.useState([]), currentRates = _f[0], setCurrentRates = _f[1];
    // Load current rates and last update time on mount
    react_1.useEffect(function () {
        loadCurrentRates();
    }, []);
    var loadCurrentRates = function () {
        var _a, _b;
        try {
            var ratesCookie = (_a = document.cookie
                .split("; ")
                .find(function (row) { return row.startsWith("coffeeRates="); })) === null || _a === void 0 ? void 0 : _a.split("=")[1];
            var timeCookie = (_b = document.cookie
                .split("; ")
                .find(function (row) { return row.startsWith("coffeeRatesUpdated="); })) === null || _b === void 0 ? void 0 : _b.split("=")[1];
            if (ratesCookie) {
                var rates = JSON.parse(decodeURIComponent(ratesCookie));
                setCurrentRates(rates);
            }
            if (timeCookie) {
                setLastUpdateTime(decodeURIComponent(timeCookie));
            }
        }
        catch (error) {
            console.error("Error loading current rates:", error);
        }
    };
    var handleFileUpload = function (e) { return __awaiter(_this, void 0, void 0, function () {
        var file, formData, response, data, error_1;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    file = (_a = e.target.files) === null || _a === void 0 ? void 0 : _a[0];
                    if (!file)
                        return [2 /*return*/];
                    // Validate file type
                    if (!file.name.endsWith(".pdf")) {
                        setUploadStatus({
                            type: "error",
                            message: "Please upload a PDF file"
                        });
                        return [2 /*return*/];
                    }
                    setIsUploading(true);
                    setUploadStatus({ type: null, message: "" });
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 4, 5, 6]);
                    formData = new FormData();
                    formData.append("file", file);
                    return [4 /*yield*/, fetch("/api/admin/extract-rates", {
                            method: "POST",
                            body: formData
                        })];
                case 2:
                    response = _b.sent();
                    return [4 /*yield*/, response.json()];
                case 3:
                    data = _b.sent();
                    if (data.success) {
                        setUploadStatus({
                            type: "success",
                            message: data.message
                        });
                        if (data.rates) {
                            setExtractedRates(data.rates);
                        }
                    }
                    else {
                        setUploadStatus({
                            type: "error",
                            message: data.error || "Failed to extract rates"
                        });
                    }
                    return [3 /*break*/, 6];
                case 4:
                    error_1 = _b.sent();
                    console.error("Upload error:", error_1);
                    setUploadStatus({
                        type: "error",
                        message: "Error uploading file. Please try again."
                    });
                    return [3 /*break*/, 6];
                case 5:
                    setIsUploading(false);
                    return [7 /*endfinally*/];
                case 6: return [2 /*return*/];
            }
        });
    }); };
    var handleSaveRates = function () { return __awaiter(_this, void 0, void 0, function () {
        var response, data, error_2;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (extractedRates.length === 0) {
                        setUploadStatus({
                            type: "error",
                            message: "No rates to save"
                        });
                        return [2 /*return*/];
                    }
                    setIsProcessing(true);
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 4, 5, 6]);
                    return [4 /*yield*/, fetch("/api/admin/save-rates", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ rates: extractedRates })
                        })];
                case 2:
                    response = _a.sent();
                    return [4 /*yield*/, response.json()];
                case 3:
                    data = _a.sent();
                    if (data.success) {
                        setUploadStatus({
                            type: "success",
                            message: "✅ Today's rates saved successfully! They will appear on the Daily Rates page."
                        });
                        setExtractedRates([]);
                        // Reload current rates to show the update
                        setTimeout(function () {
                            loadCurrentRates();
                        }, 500);
                    }
                    else {
                        setUploadStatus({
                            type: "error",
                            message: data.error || "Failed to save rates"
                        });
                    }
                    return [3 /*break*/, 6];
                case 4:
                    error_2 = _a.sent();
                    console.error("Save error:", error_2);
                    setUploadStatus({
                        type: "error",
                        message: "Error saving rates"
                    });
                    return [3 /*break*/, 6];
                case 5:
                    setIsProcessing(false);
                    return [7 /*endfinally*/];
                case 6: return [2 /*return*/];
            }
        });
    }); };
    var formatUpdateTime = function (isoString) {
        var date = new Date(isoString);
        var now = new Date();
        var diffMs = now.getTime() - date.getTime();
        var diffHours = Math.floor(diffMs / (1000 * 60 * 60));
        var diffDays = Math.floor(diffHours / 24);
        if (diffDays > 0) {
            return diffDays + " day" + (diffDays > 1 ? 's' : '') + " ago";
        }
        else if (diffHours > 0) {
            return diffHours + " hour" + (diffHours > 1 ? 's' : '') + " ago";
        }
        else {
            return 'Just now';
        }
    };
    return (React.createElement(page_shell_1.PageShell, null,
        React.createElement("div", { className: "container mx-auto px-4 py-8" },
            React.createElement("div", { className: "mb-8" },
                React.createElement("h1", { className: "text-3xl font-bold text-neutral-900" }, "Admin Dashboard"),
                React.createElement("p", { className: "text-neutral-600 mt-2" }, "Upload daily coffee rate PDFs"),
                lastUpdateTime && (React.createElement("div", { className: "mt-4 flex items-center gap-2 text-sm" },
                    React.createElement(lucide_react_1.Clock, { className: "h-4 w-4 text-[#2F6D3A]" }),
                    React.createElement("span", { className: "text-neutral-600" },
                        "Last updated: ",
                        React.createElement("strong", null, formatUpdateTime(lastUpdateTime))),
                    React.createElement("span", { className: "text-neutral-400" },
                        "(",
                        new Date(lastUpdateTime).toLocaleDateString(),
                        " at ",
                        new Date(lastUpdateTime).toLocaleTimeString(),
                        ")")))),
            React.createElement("div", { className: "grid gap-6 lg:grid-cols-2" },
                React.createElement(card_1.Card, { className: "border-neutral-200" },
                    React.createElement(card_1.CardHeader, null,
                        React.createElement(card_1.CardTitle, { className: "flex items-center gap-2" },
                            React.createElement(lucide_react_1.Upload, { className: "h-5 w-5" }),
                            "Upload Today's Rate PDF"),
                        React.createElement(card_1.CardDescription, null, "Upload the latest PDF containing coffee rate information")),
                    React.createElement(card_1.CardContent, { className: "space-y-4" },
                        React.createElement("div", { className: "border-2 border-dashed border-neutral-300 rounded-lg p-8 text-center hover:border-[#2F6D3A] transition-colors" },
                            React.createElement("input", { type: "file", accept: ".pdf", onChange: handleFileUpload, disabled: isUploading, className: "hidden", id: "pdf-upload" }),
                            React.createElement("label", { htmlFor: "pdf-upload", className: "cursor-pointer block" },
                                React.createElement("div", { className: "flex flex-col items-center gap-2" },
                                    isUploading ? (React.createElement(lucide_react_1.Loader2, { className: "h-8 w-8 text-[#2F6D3A] animate-spin" })) : (React.createElement(lucide_react_1.Upload, { className: "h-8 w-8 text-neutral-400" })),
                                    React.createElement("span", { className: "text-sm font-medium text-neutral-600" }, isUploading ? "Processing PDF..." : "Click to upload or drag and drop"),
                                    React.createElement("span", { className: "text-xs text-neutral-500" }, "PDF files only (Max 10MB)")))),
                        uploadStatus.type && (React.createElement("div", { className: "flex gap-2 p-3 rounded-lg " + (uploadStatus.type === "success"
                                ? "bg-green-50 border border-green-200"
                                : "bg-red-50 border border-red-200") },
                            uploadStatus.type === "success" ? (React.createElement(lucide_react_1.CheckCircle2, { className: "h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" })) : (React.createElement(lucide_react_1.AlertCircle, { className: "h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" })),
                            React.createElement("p", { className: uploadStatus.type === "success" ? "text-green-800" : "text-red-800" }, uploadStatus.message))),
                        React.createElement("div", { className: "text-sm text-neutral-600 bg-neutral-50 p-3 rounded-lg" },
                            React.createElement("p", { className: "font-medium mb-1" }, "\uD83D\uDCCB Daily workflow:"),
                            React.createElement("ol", { className: "list-decimal list-inside space-y-1 text-xs" },
                                React.createElement("li", null, "Upload today's PDF"),
                                React.createElement("li", null, "Review extracted rates"),
                                React.createElement("li", null, "Click \"Save All Rates\""),
                                React.createElement("li", null, "Rates automatically appear on Daily Rates page"))))),
                React.createElement(card_1.Card, { className: "border-neutral-200" },
                    React.createElement(card_1.CardHeader, null,
                        React.createElement(card_1.CardTitle, { className: "flex items-center justify-between" },
                            React.createElement("span", null, "Current Active Rates"),
                            React.createElement(button_1.Button, { variant: "ghost", size: "sm", onClick: loadCurrentRates, className: "h-8 w-8 p-0" },
                                React.createElement(lucide_react_1.RefreshCw, { className: "h-4 w-4" }))),
                        React.createElement(card_1.CardDescription, null, currentRates.length > 0
                            ? "Showing " + currentRates.length + " rate(s) currently displayed"
                            : "No rates uploaded yet")),
                    React.createElement(card_1.CardContent, { className: "space-y-3" },
                        currentRates.length > 0 ? (React.createElement("div", { className: "space-y-2 max-h-48 overflow-y-auto" }, currentRates.map(function (rate, idx) { return (React.createElement("div", { key: idx, className: "text-xs bg-neutral-50 p-2 rounded border border-neutral-200" },
                            React.createElement("div", { className: "font-medium text-neutral-900" }, rate.coffeeType),
                            React.createElement("div", { className: "text-neutral-600" },
                                "\u20B9",
                                rate.minPrice.toLocaleString(),
                                " - \u20B9",
                                rate.maxPrice.toLocaleString(),
                                " (",
                                rate.unit,
                                ")"),
                            React.createElement("div", { className: "text-neutral-500" },
                                "Date: ",
                                rate.date))); }))) : (React.createElement("div", { className: "text-center py-6 text-neutral-500 text-sm" }, "No active rates. Upload a PDF to get started.")),
                        React.createElement("div", { className: "border-t pt-3 mt-3 space-y-2" },
                            React.createElement(link_1["default"], { href: "/daily-rates" },
                                React.createElement(button_1.Button, { variant: "outline", className: "w-full justify-start bg-transparent" },
                                    React.createElement(lucide_react_1.Download, { className: "h-4 w-4 mr-2" }),
                                    "View Daily Rates Page")),
                            React.createElement(link_1["default"], { href: "/" },
                                React.createElement(button_1.Button, { variant: "outline", className: "w-full justify-start bg-transparent" },
                                    React.createElement(lucide_react_1.Download, { className: "h-4 w-4 mr-2" }),
                                    "Back to Home")))))),
            extractedRates.length > 0 && (React.createElement(card_1.Card, { className: "mt-6 border-neutral-200" },
                React.createElement(card_1.CardHeader, null,
                    React.createElement(card_1.CardTitle, { className: "flex items-center justify-between" },
                        React.createElement("span", null, "\uD83D\uDCCA Extracted Rates Preview"),
                        React.createElement("span", { className: "text-sm font-normal text-neutral-600" },
                            extractedRates.length,
                            " rate(s) found")),
                    React.createElement(card_1.CardDescription, null, "Review the extracted data before saving")),
                React.createElement(card_1.CardContent, { className: "space-y-4" },
                    React.createElement("div", { className: "overflow-x-auto" },
                        React.createElement("table", { className: "w-full text-sm" },
                            React.createElement("thead", null,
                                React.createElement("tr", { className: "border-b border-neutral-200" },
                                    React.createElement("th", { className: "text-left py-2 px-2" }, "Coffee Type"),
                                    React.createElement("th", { className: "text-left py-2 px-2" }, "Min Price"),
                                    React.createElement("th", { className: "text-left py-2 px-2" }, "Max Price"),
                                    React.createElement("th", { className: "text-left py-2 px-2" }, "Unit"),
                                    React.createElement("th", { className: "text-left py-2 px-2" }, "Region"),
                                    React.createElement("th", { className: "text-left py-2 px-2" }, "Date"))),
                            React.createElement("tbody", null, extractedRates.map(function (rate, idx) { return (React.createElement("tr", { key: idx, className: "border-b border-neutral-100" },
                                React.createElement("td", { className: "py-3 px-2 font-medium" }, rate.coffeeType),
                                React.createElement("td", { className: "py-3 px-2" },
                                    "\u20B9",
                                    rate.minPrice.toLocaleString()),
                                React.createElement("td", { className: "py-3 px-2" },
                                    "\u20B9",
                                    rate.maxPrice.toLocaleString()),
                                React.createElement("td", { className: "py-3 px-2 text-neutral-600" }, rate.unit),
                                React.createElement("td", { className: "py-3 px-2 text-neutral-600" }, rate.region),
                                React.createElement("td", { className: "py-3 px-2 text-neutral-600" }, rate.date))); })))),
                    React.createElement(button_1.Button, { onClick: handleSaveRates, disabled: isProcessing, className: "w-full bg-[#2F6D3A] hover:bg-[#245030]" }, isProcessing ? (React.createElement(React.Fragment, null,
                        React.createElement(lucide_react_1.Loader2, { className: "h-4 w-4 mr-2 animate-spin" }),
                        "Saving Today's Rates...")) : (React.createElement(React.Fragment, null,
                        React.createElement(lucide_react_1.CheckCircle2, { className: "h-4 w-4 mr-2" }),
                        "Save All Rates (This will update the Daily Rates page)")))))))));
}
exports["default"] = AdminPage;
