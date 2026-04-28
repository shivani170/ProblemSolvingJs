const arr = [1, 1, 2, 1, 1];
const k = 3;

// Nice sub array are where count of odd numbers is equivalent to k

const atMost = (k) => {
  let l = 0;
  let r = 0;
  let count = 0;
  let oddCount = 0;
  while (r < arr.length) {
    if (arr[r] % 2 === 1) oddCount++;
    while (oddCount > k) {
      if (arr[l] % 2 === 1) oddCount--;
      l++;
    }
    count += r - l + 1;
    r++;
  }
  return count
};
const CountNiceSubArr = () => {
  const result = atMost(k) - atMost(k - 1);

  console.log(result);
};
CountNiceSubArr();
