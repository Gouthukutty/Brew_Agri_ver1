-- Create database schema for BrewAgri platform
-- Run this script to set up all required tables

-- Commodities table for storing current rates and basic info
CREATE TABLE IF NOT EXISTS commodities (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    current_rate DECIMAL(10,2) NOT NULL,
    change_percentage DECIMAL(5,2) DEFAULT 0,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    unit VARCHAR(10) DEFAULT 'kg',
    currency VARCHAR(10) DEFAULT 'INR',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Price history for tracking commodity price changes over time
CREATE TABLE IF NOT EXISTS price_history (
    id SERIAL PRIMARY KEY,
    commodity_id VARCHAR(50) REFERENCES commodities(id) ON DELETE CASCADE,
    price DECIMAL(10,2) NOT NULL,
    date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(commodity_id, date)
);

-- AI predictions for commodity price forecasting
CREATE TABLE IF NOT EXISTS ai_predictions (
    id SERIAL PRIMARY KEY,
    commodity_id VARCHAR(50) REFERENCES commodities(id) ON DELETE CASCADE,
    forecast_price DECIMAL(10,2) NOT NULL,
    forecast_date DATE NOT NULL,
    confidence_percentage INTEGER CHECK (confidence_percentage >= 0 AND confidence_percentage <= 100),
    trend VARCHAR(20) CHECK (trend IN ('Upward', 'Downward', 'Stable')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Current weather conditions
CREATE TABLE IF NOT EXISTS current_weather (
    id SERIAL PRIMARY KEY,
    location VARCHAR(100) NOT NULL,
    temperature DECIMAL(4,1) NOT NULL,
    humidity INTEGER CHECK (humidity >= 0 AND humidity <= 100),
    rainfall_chance INTEGER CHECK (rainfall_chance >= 0 AND rainfall_chance <= 100),
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Hourly weather forecasts
CREATE TABLE IF NOT EXISTS hourly_forecasts (
    id SERIAL PRIMARY KEY,
    location VARCHAR(100) NOT NULL,
    forecast_time VARCHAR(10) NOT NULL, -- e.g., '6a', '9a', '12p', '3p', '6p', '9p'
    temperature DECIMAL(4,1) NOT NULL,
    rainfall_chance INTEGER CHECK (rainfall_chance >= 0 AND rainfall_chance <= 100),
    date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(location, forecast_time, date)
);

-- Seasonal rainfall data and predictions
CREATE TABLE IF NOT EXISTS seasonal_rainfall (
    id SERIAL PRIMARY KEY,
    location VARCHAR(100) NOT NULL,
    month VARCHAR(10) NOT NULL,
    average_rainfall DECIMAL(6,2) NOT NULL,
    year INTEGER NOT NULL,
    is_predicted BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(location, month, year)
);

-- Farming tips and seasonal guidance
CREATE TABLE IF NOT EXISTS farming_tips (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    summary TEXT NOT NULL,
    details TEXT NOT NULL,
    crop VARCHAR(50),
    season VARCHAR(20),
    is_ai_generated BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tip categories for future expansion
CREATE TABLE IF NOT EXISTS tip_categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_price_history_commodity_date ON price_history(commodity_id, date DESC);
CREATE INDEX IF NOT EXISTS idx_ai_predictions_commodity ON ai_predictions(commodity_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_hourly_forecasts_location_date ON hourly_forecasts(location, date, forecast_time);
CREATE INDEX IF NOT EXISTS idx_seasonal_rainfall_location_year ON seasonal_rainfall(location, year);
CREATE INDEX IF NOT EXISTS idx_farming_tips_crop ON farming_tips(crop);
CREATE INDEX IF NOT EXISTS idx_farming_tips_season ON farming_tips(season);

-- Add updated_at trigger for farming_tips
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_farming_tips_updated_at 
    BEFORE UPDATE ON farming_tips 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

COMMENT ON TABLE commodities IS 'Stores current commodity rates and basic information';
COMMENT ON TABLE price_history IS 'Historical price data for AI predictions and trend analysis';
COMMENT ON TABLE ai_predictions IS 'AI-generated price forecasts with confidence levels';
COMMENT ON TABLE current_weather IS 'Real-time weather conditions';
COMMENT ON TABLE hourly_forecasts IS 'Hourly weather forecasts for the day';
COMMENT ON TABLE seasonal_rainfall IS 'Monthly rainfall averages and AI predictions';
COMMENT ON TABLE farming_tips IS 'Crop-specific farming advice and seasonal guidance';
