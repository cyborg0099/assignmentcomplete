/**
 * Merges discontinuous time ranges within a given threshold.
 * 
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */
function mergeTimeRanges(ranges, threshold) {
 
  if (!Array.isArray(ranges) || ranges.length === 0) {
    return [];
  }
  if (typeof threshold !== "number" || threshold < 0) {
    threshold = 0;
  }

  const sorted = ranges.sort((a, b) => a[0] - b[0]); 
  const merged = [];

  let start = sorted[0][0];
  let end = sorted[0][1];
      for (let i = 1; i < sorted.length; i++) {
    const nextStart = sorted[i][0];
    const nextEnd = sorted[i][1];
    const gap = nextStart - end;

    if (gap <= threshold) {
      if (nextEnd > end) {
        end = nextEnd;
      }
    } 
    else {
      merged.push([start, end]);
      start = nextStart;
      end = nextEnd;
    }
  }
  merged.push([start, end]);
  return merged;
}
module.exports = { mergeTimeRanges };

