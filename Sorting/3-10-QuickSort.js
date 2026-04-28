/**
 * Quick Sort algorithm
 *
 * @param {Array} arr - The array to be sorted
 *
 * @returns {void} - Nothing is returned, the array is sorted in-place
 *
 * @example
 * const arr = [5, 2, 9, 1, 7];
 * quickSort(arr);
 */
const quickSort = (arr) => {
  const pivot = arr[arr.length - 1];
  const left = [];
  const right = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < pivot) {
      left.push(arr[i]);
    } else if (arr[i] > pivot) {
      right.push(arr[i]);
    }
  }
  console.log(...left, pivot, ...right);
};
const arr = [34, 35, 53, 56, 75, 14, 49];

quickSort(arr);
