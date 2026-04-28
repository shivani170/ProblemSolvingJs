const target = 9;
const arr = [2, 4, 3, 1, 8, 4, 10];

// return numbers
const TwoSum = () => {
  let l = 0;
  const sortedArr = arr.sort();
  const n = arr.length;
  let r = n - 1;
  while (l < r) {
    let sum = sortedArr[l] + sortedArr[r];

    if (sum === target) {
      console.log([sortedArr[l], sortedArr[r]]);
      return [sortedArr[l], sortedArr[r]];
    } else if (sum > target) {
      r--;
    } else l++;
  }
};

const TwoSumIndex = () => {
  const map = new Map();
  const n = arr.length;
  for (let i = 0; i < n; i++) {
    const num2 = target - arr[i];
    map.set(arr[i], i);

    if(map.has[num2]){
        return [map.get(arr[i]), i]
    }
  }
};

TwoSum();
TwoSumIndex();
