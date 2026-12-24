export function reeferCo2PerTonne(distKm = 1000, speedKph = 55, dieselLph = 2.6, payloadT = 18) {
  const hrs = distKm / speedKph;
  const dieselKg = hrs * dieselLph * 2.68; // kg CO2 / L diesel
  return dieselKg / payloadT;
}
export function netColdChainCo2(distKm, avoidSpoilFrac, foodFpKgPerKg) {
  const reefer = reeferCo2PerTonne(distKm);
  const avoided = avoidSpoilFrac * foodFpKgPerKg * 1000;
  return { reefer, avoided, netSaved: avoided - reefer, ratio: avoided / Math.max(1e-9, reefer) };
}
