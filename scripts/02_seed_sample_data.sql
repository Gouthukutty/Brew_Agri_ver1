-- Seed sample data for BrewAgri platform
-- This script populates the database with realistic sample data

-- Insert commodities
INSERT INTO commodities (id, name, current_rate, change_percentage, last_updated) VALUES
('coffee', 'Coffee', 223.00, 1.45, CURRENT_TIMESTAMP),
('arecanut', 'Arecanut', 354.25, -0.65, CURRENT_TIMESTAMP),
('pepper', 'Pepper', 612.40, 0.22, CURRENT_TIMESTAMP)
ON CONFLICT (id) DO UPDATE SET
    current_rate = EXCLUDED.current_rate,
    change_percentage = EXCLUDED.change_percentage,
    last_updated = EXCLUDED.last_updated;

-- Insert price history (last 7 days)
INSERT INTO price_history (commodity_id, price, date) VALUES
-- Coffee price history
('coffee', 208.00, CURRENT_DATE - INTERVAL '6 days'),
('coffee', 211.00, CURRENT_DATE - INTERVAL '5 days'),
('coffee', 215.00, CURRENT_DATE - INTERVAL '4 days'),
('coffee', 214.00, CURRENT_DATE - INTERVAL '3 days'),
('coffee', 218.00, CURRENT_DATE - INTERVAL '2 days'),
('coffee', 221.00, CURRENT_DATE - INTERVAL '1 day'),
('coffee', 223.00, CURRENT_DATE),

-- Arecanut price history
('arecanut', 360.00, CURRENT_DATE - INTERVAL '6 days'),
('arecanut', 358.50, CURRENT_DATE - INTERVAL '5 days'),
('arecanut', 356.75, CURRENT_DATE - INTERVAL '4 days'),
('arecanut', 355.20, CURRENT_DATE - INTERVAL '3 days'),
('arecanut', 354.80, CURRENT_DATE - INTERVAL '2 days'),
('arecanut', 354.50, CURRENT_DATE - INTERVAL '1 day'),
('arecanut', 354.25, CURRENT_DATE),

-- Pepper price history
('pepper', 610.00, CURRENT_DATE - INTERVAL '6 days'),
('pepper', 611.20, CURRENT_DATE - INTERVAL '5 days'),
('pepper', 612.00, CURRENT_DATE - INTERVAL '4 days'),
('pepper', 611.80, CURRENT_DATE - INTERVAL '3 days'),
('pepper', 612.10, CURRENT_DATE - INTERVAL '2 days'),
('pepper', 612.25, CURRENT_DATE - INTERVAL '1 day'),
('pepper', 612.40, CURRENT_DATE)
ON CONFLICT (commodity_id, date) DO UPDATE SET
    price = EXCLUDED.price;

-- Insert AI predictions
INSERT INTO ai_predictions (commodity_id, forecast_price, forecast_date, confidence_percentage, trend) VALUES
('coffee', 227.50, CURRENT_DATE + INTERVAL '7 days', 82, 'Upward'),
('arecanut', 352.00, CURRENT_DATE + INTERVAL '7 days', 75, 'Downward'),
('pepper', 615.20, CURRENT_DATE + INTERVAL '7 days', 78, 'Upward')
ON CONFLICT DO NOTHING;

-- Insert current weather
INSERT INTO current_weather (location, temperature, humidity, rainfall_chance, last_updated) VALUES
('default', 27.0, 72, 35, CURRENT_TIMESTAMP)
ON CONFLICT DO NOTHING;

-- Insert hourly forecasts for today
INSERT INTO hourly_forecasts (location, forecast_time, temperature, rainfall_chance, date) VALUES
('default', '6a', 22.0, 10, CURRENT_DATE),
('default', '9a', 24.0, 18, CURRENT_DATE),
('default', '12p', 27.0, 25, CURRENT_DATE),
('default', '3p', 29.0, 35, CURRENT_DATE),
('default', '6p', 26.0, 40, CURRENT_DATE),
('default', '9p', 24.0, 30, CURRENT_DATE)
ON CONFLICT (location, forecast_time, date) DO UPDATE SET
    temperature = EXCLUDED.temperature,
    rainfall_chance = EXCLUDED.rainfall_chance;

-- Insert seasonal rainfall data
INSERT INTO seasonal_rainfall (location, month, average_rainfall, year, is_predicted) VALUES
('default', 'Jan', 48.0, EXTRACT(YEAR FROM CURRENT_DATE)::INTEGER, false),
('default', 'Feb', 52.0, EXTRACT(YEAR FROM CURRENT_DATE)::INTEGER, false),
('default', 'Mar', 85.0, EXTRACT(YEAR FROM CURRENT_DATE)::INTEGER, false),
('default', 'Apr', 120.0, EXTRACT(YEAR FROM CURRENT_DATE)::INTEGER, false),
('default', 'May', 210.0, EXTRACT(YEAR FROM CURRENT_DATE)::INTEGER, false),
('default', 'Jun', 310.0, EXTRACT(YEAR FROM CURRENT_DATE)::INTEGER, false),
('default', 'Jul', 340.0, EXTRACT(YEAR FROM CURRENT_DATE)::INTEGER, false),
('default', 'Aug', 300.0, EXTRACT(YEAR FROM CURRENT_DATE)::INTEGER, false),
('default', 'Sep', 220.0, EXTRACT(YEAR FROM CURRENT_DATE)::INTEGER, false),
('default', 'Oct', 140.0, EXTRACT(YEAR FROM CURRENT_DATE)::INTEGER, false),
('default', 'Nov', 80.0, EXTRACT(YEAR FROM CURRENT_DATE)::INTEGER, false),
('default', 'Dec', 55.0, EXTRACT(YEAR FROM CURRENT_DATE)::INTEGER, false)
ON CONFLICT (location, month, year) DO UPDATE SET
    average_rainfall = EXCLUDED.average_rainfall,
    is_predicted = EXCLUDED.is_predicted;

-- Insert farming tips
INSERT INTO farming_tips (id, title, summary, details, crop, season, is_ai_generated) VALUES
('t1', 'Mulching for Moisture Retention', 'Apply organic mulch to conserve soil moisture and suppress weeds.', 'Use dried leaves or compost around the root zone (avoid direct stem contact). Target 5–8 cm layer. Reapply post heavy rains. Benefits include reduced evapotranspiration, better soil structure, and increased microbial activity.', 'Coffee', 'Pre-Monsoon', true),

('t2', 'Shade Management Before Monsoon', 'Prune excess shade to prevent fungal issues and improve airflow.', 'Thin canopy to allow dappled light. Remove diseased fronds. Sanitize tools between cuts. Combine with preventative copper oxychloride spray if disease pressure is high.', 'Arecanut', 'Pre-Monsoon', true),

('t3', 'Pepper Vines Nutrient Boost', 'Split nitrogen applications aligned with rainfall pattern.', 'Apply balanced NPK in split doses—pre‑monsoon and mid‑monsoon. Incorporate into moist soil; add biofertilizers to enhance uptake. Monitor leaf color and internode length for deficiency signs.', 'Pepper', 'Monsoon', true),

('t4', 'Coffee Berry Disease Prevention', 'Implement preventive measures against coffee berry disease during humid conditions.', 'Apply copper-based fungicides before monsoon onset. Ensure proper drainage around coffee plants. Remove and destroy infected berries. Maintain optimal spacing between plants for air circulation.', 'Coffee', 'Monsoon', true),

('t5', 'Arecanut Harvesting Timing', 'Optimize harvest timing for maximum yield and quality.', 'Harvest when nuts are fully mature but before over-ripening. Look for orange-yellow color development. Harvest in dry weather to prevent fungal infections. Process immediately after harvesting for best quality.', 'Arecanut', 'Post-Monsoon', false),

('t6', 'Pepper Vine Training', 'Proper training techniques for healthy pepper vine growth.', 'Train vines on support poles or trees. Prune lateral branches to encourage vertical growth. Remove weak and diseased shoots regularly. Maintain 2-3 main stems per vine for optimal production.', 'Pepper', 'All Season', false)
ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    summary = EXCLUDED.summary,
    details = EXCLUDED.details,
    crop = EXCLUDED.crop,
    season = EXCLUDED.season,
    is_ai_generated = EXCLUDED.is_ai_generated,
    updated_at = CURRENT_TIMESTAMP;

-- Insert tip categories
INSERT INTO tip_categories (name, description) VALUES
('Disease Management', 'Tips for preventing and managing plant diseases'),
('Nutrient Management', 'Guidance on fertilization and soil nutrition'),
('Harvesting', 'Best practices for crop harvesting and post-harvest handling'),
('Pest Control', 'Integrated pest management strategies'),
('Irrigation', 'Water management and irrigation techniques'),
('Soil Health', 'Maintaining and improving soil quality')
ON CONFLICT (name) DO UPDATE SET
    description = EXCLUDED.description;
