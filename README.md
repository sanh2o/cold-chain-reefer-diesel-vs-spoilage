# Reefer Diesel vs. Spoilage Carbon

**Question:** Does burning diesel to refrigerate produce emit MORE or LESS CO₂ than letting 15% of it rot?

> Net GHG balance comparing reefer diesel (2.5 L/hr over transit) against avoided embodied farm & methane emissions from spoiled cargo.

Part of the open-calculation Tier 3 series (`#316`, `Supply-chain ghosts & chokepoints`). Parent scaffold: `FarmToTableAtlas`.

## Live site (once published)
- GitHub Pages: `https://sanh2o.github.io/cold-chain-reefer-diesel-vs-spoilage/`
- Interactive calculator: `calculator.html`
- Equations, sources & limits: `methods.html`
- Deterministic outputs: `results/RESULTS.md` and `results/results.csv`

## Reproduce locally
```bash
python3 scripts/build_data.py
node --test tests/*.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

## What This Calculation Cannot Say
- Excludes refrigerant leakages (HFC-404A GWP ~3,922) which require tight hose upkeep.
- Does not add cold-room pre-cooling electricity at farm packhouses.

## License
MIT License — see `LICENSE`. Zero LLM calls in the calculation pipeline.
