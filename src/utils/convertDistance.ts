/**
 * Converts distance from meters to a readable string.
 * - If < 1000 meters → returns "850 m"
 * - If ≥ 1000 meters → returns "1.25 km"
 *
 * @param meters - Distance in meters.
 * @param decimalPlaces - Decimal places for km formatting. Default is 2.
 * @returns Formatted distance string.
 */
export function formatDistance(meters: number, decimalPlaces: number = 2): string {
  if (typeof meters !== 'number' || isNaN(meters)) return '0 m';

  if (meters < 1000) {
    return `${Math.round(meters)} m`;
  }

  const km = meters / 1000;
  return `${km.toFixed(decimalPlaces)} km`;
}
