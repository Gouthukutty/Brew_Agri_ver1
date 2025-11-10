"use strict";
exports.__esModule = true;
exports.AnalysisResults = void 0;
var card_1 = require("@/components/ui/card");
var badge_1 = require("@/components/ui/badge");
var lucide_react_1 = require("lucide-react");
exports.AnalysisResults = function (_a) {
    var result = _a.result;
    var isHealthy = result.diseases.length === 0;
    return (React.createElement("div", { className: "space-y-6" },
        React.createElement("div", { className: "flex items-center gap-2 mb-4" },
            isHealthy ? (React.createElement(lucide_react_1.CheckCircle, { className: "w-5 h-5 text-green-500" })) : (React.createElement(lucide_react_1.AlertTriangle, { className: "w-5 h-5 text-yellow-500" })),
            React.createElement(badge_1.Badge, { variant: isHealthy ? "outline" : "destructive" },
                (result.confidence * 100).toFixed(1),
                "% Confidence")),
        React.createElement("div", null,
            React.createElement("h3", { className: "font-semibold mb-2" }, "Plant Analysis"),
            React.createElement("p", null,
                "Type: ",
                result.plantType),
            React.createElement("p", null,
                "Health Status: ",
                result.healthStatus)),
        result.diseases.length > 0 && (React.createElement("div", null,
            React.createElement("h3", { className: "font-semibold mb-2" }, "Detected Issues"),
            React.createElement("div", { className: "space-y-4" }, result.diseases.map(function (disease, idx) { return (React.createElement(card_1.Card, { key: idx, className: "p-4 bg-muted/50" },
                React.createElement("h4", { className: "font-medium mb-1" }, disease.name),
                React.createElement(badge_1.Badge, { className: "mb-2" }, disease.severity),
                React.createElement("p", { className: "text-sm mb-2" }, disease.description),
                React.createElement("p", { className: "text-sm" },
                    React.createElement("strong", null, "Treatment:"),
                    " ",
                    disease.treatment))); })))),
        React.createElement("div", null,
            React.createElement("h3", { className: "font-semibold mb-2" }, "Nutrient Levels"),
            React.createElement("div", { className: "grid grid-cols-2 gap-4" },
                React.createElement("div", null,
                    React.createElement("p", { className: "text-sm" },
                        "Nitrogen: ",
                        result.nutrients.nitrogen),
                    React.createElement("p", { className: "text-sm" },
                        "Phosphorus: ",
                        result.nutrients.phosphorus)),
                React.createElement("div", null,
                    React.createElement("p", { className: "text-sm" },
                        "Potassium: ",
                        result.nutrients.potassium),
                    React.createElement("p", { className: "text-sm" },
                        "Other Issues: ",
                        result.nutrients.otherDeficiencies)))),
        React.createElement("div", null,
            React.createElement("h3", { className: "font-semibold mb-2" }, "Recommendations"),
            React.createElement("ul", { className: "list-disc pl-5 space-y-1" }, result.overallRecommendations.map(function (rec, idx) { return (React.createElement("li", { key: idx, className: "text-sm" }, rec)); })))));
};
