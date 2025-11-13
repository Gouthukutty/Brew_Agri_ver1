#!/usr/bin/env python3
import sys
import json
import re
import pdfplumber


def extract_karnataka_prices(pdf_path: str):
    """
    Parses the full PDF text to find and extract Karnataka raw coffee prices.
    Based on the working extraction logic that finds the "Raw Coffee Price (Karnataka)" section.
    """
    # Read all text from PDF
    with pdfplumber.open(pdf_path) as pdf:
        full_text = "\n".join(page.extract_text() or "" for page in pdf.pages)
    
    # Coffee type name mapping
    # Based on PDF format: Ar.Pmt, Ar.Chy, Rob.Pmt, Rob.Chy
    name_map = {
        "Ar.Pmt": "Arabica",  # Ar.Pmt typically maps to Arabica
        "Ar.Chy": "Arabica Parchment",  # Ar.Chy typically maps to Arabica Parchment
        "Rob.Pmt": "Robusta Parchment",
        "Rob.Chy": "Robusta Cherry",
    }
    
    rates = []
    report_date = None
    
    try:
        lines = full_text.split('\n')
        start_index = -1
        
        # Find the "Raw Coffee Price (Karnataka)" section
        for i, line in enumerate(lines):
            if "Raw Coffee Price (Karnataka)" in line:
                start_index = i
                break
        
        if start_index != -1:
            # Extract date from the section title or nearby lines
            date_match = re.search(r'(\d{2}\.\d{2}\.\d{4})', lines[start_index])
            if date_match:
                report_date = date_match.group(1)
            else:
                # Try to find date in nearby lines (check up to 5 lines before and after)
                for i in range(max(0, start_index - 5), min(len(lines), start_index + 5)):
                    date_match = re.search(r'(\d{2}\.\d{2}\.\d{4})', lines[i])
                    if date_match:
                        report_date = date_match.group(1)
                        break
            
            # Look for header and value lines - they might be on different lines
            # Try to find lines containing coffee type abbreviations
            header_line = ""
            value_line = ""
            
            # Search for header line (contains Ar.Pmt, Ar.Chy, etc.)
            for i in range(start_index, min(len(lines), start_index + 5)):
                if any(token in lines[i] for token in ["Ar.Pmt", "Ar.Chy", "Rob.Pmt", "Rob.Chy"]):
                    header_line = lines[i]
                    # Value line is usually the next line
                    if i + 1 < len(lines):
                        value_line = lines[i + 1]
                    break
            
            # If we didn't find it, try the original approach
            if not header_line:
                header_line = lines[start_index + 1] if start_index + 1 < len(lines) else ""
                value_line = lines[start_index + 2] if start_index + 2 < len(lines) else ""
            
            # Parse headers and values
            headers = header_line.split()
            # Try to find price ranges in the value line (format: "7500 - 7800" or "7,500 - 7,800")
            values = re.findall(r'([\d,]+\s*-\s*[\d,]+)', value_line)
            
            if headers and values and len(headers) == len(values):
                # Match headers with values
                for header, value in zip(headers, values):
                    v_clean = value.replace(",", "").replace(" ", "")
                    parts = [p.strip() for p in v_clean.split("-")]
                    try:
                        min_p = int(parts[0])
                        max_p = int(parts[1])
                        rates.append({
                            "coffeeType": name_map.get(header, header),
                            "minPrice": min_p,
                            "maxPrice": max_p,
                        })
                    except Exception:
                        continue
            else:
                # Alternative parsing: split value line and match pairs
                # Remove commas and split by whitespace
                values_from_split = re.findall(r'[\d,]+', value_line)
                if headers and len(headers) * 2 <= len(values_from_split):
                    # Try to match each header with two consecutive numbers
                    for i, header in enumerate(headers):
                        idx = i * 2
                        if idx + 1 < len(values_from_split):
                            try:
                                min_p = int(values_from_split[idx].replace(",", ""))
                                max_p = int(values_from_split[idx + 1].replace(",", ""))
                                rates.append({
                                    "coffeeType": name_map.get(header, header),
                                    "minPrice": min_p,
                                    "maxPrice": max_p,
                                })
                            except Exception:
                                continue
                elif headers:
                    # Last resort: try to find price pairs near each header token
                    for header in headers:
                        # Find the header token in the text and look for numbers nearby
                        header_pos = full_text.find(header)
                        if header_pos != -1:
                            # Look for price range in a window around the header
                            window_start = max(0, header_pos - 50)
                            window_end = min(len(full_text), header_pos + 200)
                            window_text = full_text[window_start:window_end]
                            price_match = re.search(r'([\d,]+\s*-\s*[\d,]+)', window_text)
                            if price_match:
                                v = price_match.group(1)
                                v_clean = v.replace(",", "").replace(" ", "")
                                parts = [p.strip() for p in v_clean.split("-")]
                                try:
                                    min_p = int(parts[0])
                                    max_p = int(parts[1])
                                    rates.append({
                                        "coffeeType": name_map.get(header, header),
                                        "minPrice": min_p,
                                        "maxPrice": max_p,
                                    })
                                except Exception:
                                    continue
    
    except Exception as e:
        # If structured parsing fails, try fallback token-based search
        # Log error for debugging (but don't print to stdout as it would break JSON output)
        import sys
        sys.stderr.write(f"Error in structured parsing: {str(e)}\n")
    
    # Fallback: token-based searching if structured parsing didn't work
    if not rates:
        # Extract date if present anywhere
        date_match = re.search(r"(\d{2}\.\d{2}\.\d{4})", full_text)
        if date_match:
            report_date = date_match.group(1)
        
        # For each known token, find a price range near it
        token_pattern = re.compile(r"(Ar\.Pmt|Ar\.Chy|Rob\.Pmt|Rob\.Chy)[:\s\-]*([\d,]+\s*-\s*[\d,]+)", re.IGNORECASE)
        for m in token_pattern.finditer(full_text):
            token = m.group(1).strip()
            v = m.group(2)
            v_clean = v.replace(",", "").replace(" ", "")
            parts = [p.strip() for p in v_clean.split("-")]
            try:
                min_p = int(parts[0])
                max_p = int(parts[1])
                rates.append({
                    "coffeeType": name_map.get(token, token),
                    "minPrice": min_p,
                    "maxPrice": max_p,
                })
            except Exception:
                continue
    
    # Deduplicate rates by coffeeType (keep first)
    seen = set()
    final_rates = []
    for r in rates:
        if r["coffeeType"] in seen:
            continue
        seen.add(r["coffeeType"])
        final_rates.append(r)
    
    if not final_rates:
        return None
    
    return {
        "date": report_date or "",
        "region": "Karnataka",
        "rates": final_rates,
    }


def main():
    if len(sys.argv) < 2:
        print(json.dumps({"error": "missing_pdf_path"}))
        sys.exit(2)

    pdf_path = sys.argv[1]
    try:
        data = extract_karnataka_prices(pdf_path)
        if not data:
            print(json.dumps({"error": "no_karnataka_section_found"}))
            sys.exit(3)
        print(json.dumps(data))
    except Exception as e:
        print(json.dumps({"error": "exception", "message": str(e)}))
        sys.exit(1)


if __name__ == "__main__":
    main()
