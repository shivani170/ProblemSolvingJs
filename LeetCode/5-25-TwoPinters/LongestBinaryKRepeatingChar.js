const arr = [1, 0, 0, 1, 1, 0];
const k = 2;

// Count of binary Sub Array containing sum exact k

const atMost = (t) => {
  let l = 0;
  let r = 0;
  let sum = 0;
  let count = 0;

  while (r < arr.length) {
    sum += arr[r];

    while (sum > t) {
      sum -= arr[l];
      l++;
    }
    count += r - l + 1;
    r++;
  }
  return count;
};
const LongestBinaryKRepeatingChar = () => {
  const result = atMost(k) - atMost(k - 1);
  console.log(result);
};
LongestBinaryKRepeatingChar();
