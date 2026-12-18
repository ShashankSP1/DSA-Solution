function duplicateElmIndexes(arr, target) {
  const first = findBoundary(arr, target, true);
  const last = findBoundary(arr, target, false);
  if (first === -1) {
    return [-1, -1];
  }
  return [first, last];
}
function findBoundary(arr, target, findFirst) {
  let low = 0;
  let high = arr.length - 1;
  let result = -1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);

    if (arr[mid] === target) {
      result = mid;

      if (findFirst) {
        high = mid - 1;
      } else {
        low = mid + 1;
      }
    } else if (arr[mid] < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return result;
}
console.log(duplicateElmIndexes([1, 2, 2, 2, 3, 4, 4, 5], 2));
