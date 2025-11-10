#!/usr/bin/env python3
import sys
import json
import re
import pdfplumber


def extract_karnataka_prices(pdf_path: str):
    # Read all text from PDF
    with pdfplumber.open(pdf_path) as pdf:
        text = "\n".join(page.extract_text() or "" for page in pdf.pages)
    # First try: structured Karnataka section containing header line and a value line
    pattern = re.compile(
        r"Raw Coffee Price \(Karnataka\).*?on\s+(\d{2}\.\d{2}\.\d{4}).*?Rs/50\s*Kg\s*(.*?)\n([\d,\s\-]+)",
        re.DOTALL | re.IGNORECASE,
    )
    match = pattern.search(text)
    name_map = {
        "Ar.Pmt": "Arabica",
        "Ar.Chy": "Arabica Parchment",
        "Rob.Pmt": "Robusta Parchment",
        "Rob.Chy": "Robusta Cherry",
    }

    rates = []
    report_date = None

    if match:
        report_date = match.group(1).strip()
        headers_line = match.group(2).strip()
        values_line = match.group(3).strip()
        headers = headers_line.split()
        values = re.findall(r"[\d,]+\s*-\s*[\d,]+", values_line)
        for h, v in zip(headers, values):
            v_clean = v.replace(",", "")
            parts = [p.strip() for p in v_clean.split("-")]
            try:
                min_p = int(parts[0])
                max_p = int(parts[1])
            except Exception:
                continue
            rates.append({
                "coffeeType": name_map.get(h, h),
                "minPrice": min_p,
                "maxPrice": max_p,
            })

    # If that failed, try token-based searching anywhere in the document
    if not rates:
        # Extract date if present anywhere
        date_match = re.search(r"(\d{2}\.\d{2}\.\d{4})", text)
        if date_match:
            report_date = date_match.group(1)

        # For each known token, find a price range near it
        token_pattern = re.compile(r"(Ar\.Pmt|Ar\.Chy|Rob\.Pmt|Rob\.Chy)[:\s\-]*([\d,]+\s*-\s*[\d,]+)", re.IGNORECASE)
        for m in token_pattern.finditer(text):
            token = m.group(1).strip()
            v = m.group(2)
            v_clean = v.replace(",", "")
            parts = [p.strip() for p in v_clean.split("-")]
            try:
                min_p = int(parts[0])
                max_p = int(parts[1])
            except Exception:
                continue
            rates.append({
                "coffeeType": name_map.get(token, token),
                "minPrice": min_p,
                "maxPrice": max_p,
            })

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
