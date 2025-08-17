// You are given an array prices where prices[i] is the price of a given stock on the ith day.

// You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock.

// Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.

// Example 1:

// Input: prices = [7,1,5,3,6,4]
// Output: 5
// Explanation: Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.
// Note that buying on day 2 and selling on day 1 is not allowed because you must buy before you sell.
// Example 2:

// Input: prices = [7, 6, 4, 3, 1]
// Output: 0
// Explanation: In this case, no transactions are done and the max profit = 0.

var maxProfit = (prices) => {
  let diff = 0;
  let maxDiff = 0;
  for (let i = 0; i < prices.length - 1; i++) {
    for (let j = i + 1; j < prices.length; j++) {
      // 5 - 1
      let a = prices[i];
      let b = prices[j];
      diff = b - a;
      if (diff > maxDiff) {
        maxDiff = diff;
      }
    }

  }
  console.log(maxDiff)
  return maxDiff

};

maxProfit([7, 1, 4, 3, 10]);

  // i=0 j=1 diff=-1 maxDiff=0
  // i=0 j=2 diff=-3 maxDiff=0
  // i=0 j=3 diff=-4 maxDiff=0
  // i=0 j=4 diff=-6 maxDiff=0

  // i=1 j=2 diff=3 maxDiff=3
  // i=1 j=3 diff=2 maxDiff=3
  // i=1 j=4 diff=9 maxDiff=9

  // i=2 j=3 diff=-1 maxDiff=9
  // i=2 j=4 diff=6 maxDiff=9

  // i=3 j=4 diff=7 maxDiff=9
