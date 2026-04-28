const arr = [6, 2, 3, 4, 7, 2, 1, 7, 1];
const k = 4;
// Maximum Point you can obtain from cards with given max subArray length
const MaxPointViaCard = () => {
  let maxSum = 0;
  let lSum = 0;

  for (let i = 0; i < k; i++) {
    lSum = lSum + arr[i];
  }
  let rSum = 0;
  for (let i = 1; i < k; i++) {
    lSum = lSum - arr[k - i];
    rSum = rSum + arr[arr.length - i];
    maxSum = Math.max(maxSum, lSum + rSum);
  }

  console.log(maxSum);
  return maxSum;
};
MaxPointViaCard();

// l = 0, r=0, sum=6, maxSum=6
// l = 0, r=1, sum=8, maxSum=6
// l = 0, r=2, sum=11, maxSum=11
// l = 0, r=3, sum=15, maxSum=15
// l = 0, r=4, sum=22, maxSum=15

// l = 1, r=4, sum=16, maxSum=16
// l = 2, r=5, sum=16, maxSum=16
// l = 3, r=6, sum=14, maxSum=16
// l = 4, r=7, sum=17, maxSum=17
// l = 5, r=8, sum=10, maxSum=17
