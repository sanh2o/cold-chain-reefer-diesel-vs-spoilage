#!/usr/bin/env python3
"""Generate web/data/study.json for cold-chain-reefer-diesel-vs-spoilage."""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"
PAYLOAD = {
  "schema": "reefer-spoilage-v1",
  "foods": [
    {
      "id": "onion",
      "label": "Dry onions / potatoes",
      "fp": 0.45,
      "avoid_spoil": 0.03,
      "note": "Shelf-stable ambient"
    },
    {
      "id": "tomato",
      "label": "Tomatoes",
      "fp": 1.1,
      "avoid_spoil": 0.16,
      "note": "Fast bruise & rot"
    },
    {
      "id": "berries",
      "label": "Strawberries",
      "fp": 1.8,
      "avoid_spoil": 0.25,
      "note": "Extreme perishability"
    },
    {
      "id": "milk",
      "label": "Fresh milk / dairy",
      "fp": 3.15,
      "avoid_spoil": 0.2,
      "note": "High farm methane"
    },
    {
      "id": "chicken",
      "label": "Poultry meat",
      "fp": 6.9,
      "avoid_spoil": 0.12,
      "note": "Zero ambient safety"
    }
  ]
}


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(PAYLOAD, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Wrote {OUT.name} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
