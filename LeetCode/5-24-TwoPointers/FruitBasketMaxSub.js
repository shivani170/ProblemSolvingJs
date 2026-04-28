const arr = [3, 4, 4, 1, 2, 1, 1, 2, 3, 3, 4];
const basket = 2;
const FruitBasketMaxSub = () => {
  let l = 0;
  let r = 0;
  let maxLen = 0;
  let hashMap = new Map();

  while (r < arr.length) {
    hashMap.set(arr[r], (hashMap.get(arr[r]) || 0) + 1);

    while (hashMap.size > basket) {
      hashMap.set(arr[l], hashMap.get(arr[l]) - 1);

      if (hashMap.get(arr[l]) === 0) {
        hashMap.delete(arr[l]);
      }
      l++;
    }

    maxLen = Math.max(maxLen, r - l + 1);
    r++;
  }
  console.log(maxLen);
};

FruitBasketMaxSub();

// // Dry run
// l=0, r=0,  hashMap= {3, 1},maxLen = 1
// l=0, r=0,  hashMap= {3, 1},maxLen = 1
