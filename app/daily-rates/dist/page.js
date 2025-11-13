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
var page_shell_1 = require("@/components/page-shell");
var section_header_1 = require("@/components/section-header");
var rate_card_1 = require("@/components/rate-card");
var card_1 = require("@/components/ui/card");
var badge_1 = require("@/components/ui/badge");
var react_1 = require("react");
var ai_prediction_dialog_1 = require("@/components/ai-prediction-dialog");
var lucide_react_1 = require("lucide-react");
function DailyRatesPage() {
    var _this = this;
    var _a = react_1.useState(false), open = _a[0], setOpen = _a[1];
    var _b = react_1.useState([]), savedRates = _b[0], setSavedRates = _b[1];
    var _c = react_1.useState(true), isLoading = _c[0], setIsLoading = _c[1];
    react_1.useEffect(function () {
        // Try to load rates from cookie or admin API
        var loadRates = function () { return __awaiter(_this, void 0, void 0, function () {
            var cookie, rates;
            var _a;
            return __generator(this, function (_b) {
                try {
                    cookie = (_a = document.cookie
                        .split("; ")
                        .find(function (row) { return row.startsWith("coffeeRates="); })) === null || _a === void 0 ? void 0 : _a.split("=")[1];
                    if (cookie) {
                        rates = JSON.parse(decodeURIComponent(cookie));
                        if (Array.isArray(rates) && rates.length > 0 && rates[0].coffeeType) {
                            setSavedRates(rates);
                        }
                    }
                    else {
                        console.warn("Invalid rates format in cookie", rates);
                    }
                }
                catch (error) {
                    console.error("Error loading rates:", error);
                }
                finally {
                    setIsLoading(false);
                }
                return [2 /*return*/];
            });
        }); };
        loadRates();
        // Refresh rates every 5 minutes in case they\'re updated
        var interval = setInterval(loadRates, 5 * 60 * 1000);
        return function () { return clearInterval(interval); };
    }, []);
    var commodities = [
        { name: "Coffee", rate: 223.0, changePct: 1.45 },
        { name: "Arecanut", rate: 354.25, changePct: -0.65 },
        { name: "Pepper", rate: 612.4, changePct: 0.22 },
    ];
    var coffeeVarieties = savedRates.length > 0
        ? savedRates.map(function (rate) { return ({
            name: rate.coffeeType,
            priceRange: { min: rate.minPrice, max: rate.maxPrice },
            mainPrice: Math.round((rate.minPrice + rate.maxPrice) / 2)
        }); })
        : [
            { name: "Arabica", priceRange: { min: 7500, max: 7800 }, mainPrice: 7650 },
            { name: "Arabica Parchment", priceRange: { min: 8500, max: 8700 }, mainPrice: 8600 },
            { name: "Robusta Cherry", priceRange: { min: 6200, max: 6400 }, mainPrice: 6300 },
            { name: "Robusta Parchment", priceRange: { min: 7000, max: 7200 }, mainPrice: 7100 },
        ];
    var date = savedRates.length > 0 ? savedRates[0].date : "06.10.2025";
    var unit = savedRates.length > 0 ? savedRates[0].unit : "Rs/50 Kg";
    // Calculate average Karnataka price
    var avgPrice = Math.round(coffeeVarieties.reduce(function (sum, v) { return sum + v.mainPrice; }, 0) / coffeeVarieties.length);
    return (React.createElement(page_shell_1.PageShell, null,
        React.createElement("section", { className: "container mx-auto px-4 py-10" },
            React.createElement("h2", { className: "text-3xl font-bold text-center mb-8" }, "Today\\'s Commodity Rates"),
            React.createElement("div", { className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3" }, commodities.map(function (c) { return (React.createElement(rate_card_1.RateCard, { key: c.name, name: c.name, rate: c.rate, changePct: c.changePct, onClick: function () {
                    if (c.name === "Coffee")
                        setOpen(true);
                } })); })),
            React.createElement("section", { className: "mt-16 pt-16 border-t" },
                React.createElement("div", { className: "mb-12" },
                    React.createElement(section_header_1["default"], { title: "Karnataka Coffee Prices", subtitle: "Raw Coffee Price Analysis" }),
                    React.createElement("div", { className: "mt-6 flex flex-wrap gap-4" },
                        React.createElement("div", { className: "flex items-center gap-2 text-sm" },
                            React.createElement(lucide_react_1.Calendar, { className: "h-4 w-4 text-[#2F6D3A]" }),
                            React.createElement("span", { className: "text-neutral-600" },
                                "As of ",
                                date)),
                        React.createElement("div", { className: "flex items-center gap-2 text-sm" },
                            React.createElement(lucide_react_1.MapPin, { className: "h-4 w-4 text-[#2F6D3A]" }),
                            React.createElement("span", { className: "text-neutral-600" }, "Karnataka Region")),
                        React.createElement(badge_1.Badge, { className: "bg-[#2F6D3A] hover:bg-[#1f4820]" }, unit))),
                React.createElement("div", { className: "mb-10 rounded-2xl border-2 border-[#2F6D3A] bg-gradient-to-br from-[#2F6D3A]/5 to-[#2F6D3A]/10 p-8" },
                    React.createElement("div", { className: "flex items-start justify-between" },
                        React.createElement("div", null,
                            React.createElement("p", { className: "text-sm font-medium uppercase tracking-widest text-[#2F6D3A]" }, "Average Karnataka Coffee Price"),
                            React.createElement("h2", { className: "mt-2 text-5xl font-bold text-[#2F6D3A]" },
                                "\u20B9",
                                avgPrice.toLocaleString()),
                            React.createElement("p", { className: "mt-1 text-sm text-neutral-600" }, unit)),
                        React.createElement(lucide_react_1.TrendingUp, { className: "h-16 w-16 text-[#2F6D3A] opacity-20" }))),
                React.createElement("div", { className: "mb-8" },
                    React.createElement("h3", { className: "mb-6 text-xl font-semibold text-neutral-900" }, "Coffee Varieties"),
                    React.createElement("div", { className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-4" }, coffeeVarieties.map(function (variety) { return (React.createElement(card_1.Card, { key: variety.name, className: "border border-[#A67B5B]/20 bg-white transition-all hover:shadow-lg hover:border-[#2F6D3A]/40" },
                        React.createElement(card_1.CardHeader, { className: "pb-3" },
                            React.createElement(card_1.CardTitle, { className: "text-lg text-neutral-900" }, variety.name)),
                        React.createElement(card_1.CardContent, { className: "space-y-4" },
                            React.createElement("div", { className: "rounded-lg bg-[#2F6D3A]/5 p-3" },
                                React.createElement("p", { className: "text-xs uppercase tracking-wide text-neutral-600" }, "Main Price"),
                                React.createElement("p", { className: "mt-1 text-2xl font-bold text-[#2F6D3A]" },
                                    "\u20B9",
                                    variety.mainPrice.toLocaleString())),
                            React.createElement("div", { className: "space-y-2" },
                                React.createElement("p", { className: "text-xs uppercase tracking-wide text-neutral-600" }, "Price Range"),
                                React.createElement("div", { className: "flex items-center justify-between" },
                                    React.createElement("div", null,
                                        React.createElement("p", { className: "text-xs text-neutral-500" }, "Min"),
                                        React.createElement("p", { className: "text-sm font-semibold text-neutral-700" },
                                            "\u20B9",
                                            variety.priceRange.min.toLocaleString())),
                                    React.createElement("div", { className: "h-0.5 flex-1 bg-neutral-200 mx-2" }),
                                    React.createElement("div", { className: "text-right" },
                                        React.createElement("p", { className: "text-xs text-neutral-500" }, "Max"),
                                        React.createElement("p", { className: "text-sm font-semibold text-neutral-700" },
                                            "\u20B9",
                                            variety.priceRange.max.toLocaleString())))),
                            React.createElement("div", { className: "rounded-lg bg-neutral-50 p-2 text-center" },
                                React.createElement("p", { className: "text-xs text-neutral-600" },
                                    "Spread: \u20B9",
                                    (variety.priceRange.max - variety.priceRange.min).toLocaleString()))))); }))),
                React.createElement("div", { className: "rounded-2xl border border-[#A67B5B]/20 overflow-hidden" },
                    React.createElement("div", { className: "overflow-x-auto" },
                        React.createElement("table", { className: "w-full" },
                            React.createElement("thead", { className: "bg-[#2F6D3A]/5" },
                                React.createElement("tr", null,
                                    React.createElement("th", { className: "px-6 py-4 text-left text-sm font-semibold text-neutral-900" }, "Coffee Type"),
                                    React.createElement("th", { className: "px-6 py-4 text-right text-sm font-semibold text-neutral-900" }, "Min Price (\u20B9)"),
                                    React.createElement("th", { className: "px-6 py-4 text-right text-sm font-semibold text-neutral-900" }, "Max Price (\u20B9)"),
                                    React.createElement("th", { className: "px-6 py-4 text-right text-sm font-semibold text-neutral-900" }, "Average (\u20B9)"))),
                            React.createElement("tbody", { className: "divide-y divide-[#A67B5B]/10" }, coffeeVarieties.map(function (variety, idx) { return (React.createElement("tr", { key: variety.name, className: idx % 2 === 0 ? "bg-white" : "bg-neutral-50" },
                                React.createElement("td", { className: "px-6 py-4 font-medium text-neutral-900" }, variety.name),
                                React.createElement("td", { className: "px-6 py-4 text-right text-neutral-600" },
                                    "\u20B9",
                                    variety.priceRange.min.toLocaleString()),
                                React.createElement("td", { className: "px-6 py-4 text-right text-neutral-600" },
                                    "\u20B9",
                                    variety.priceRange.max.toLocaleString()),
                                React.createElement("td", { className: "px-6 py-4 text-right font-semibold text-[#2F6D3A]" },
                                    "\u20B9",
                                    variety.mainPrice.toLocaleString()))); }))))))),
        React.createElement(ai_prediction_dialog_1.AIPredictionDialog, { open: open, onOpenChange: setOpen, title: "Coffee \u2022 AI Prediction" })));
}
exports["default"] = DailyRatesPage;
