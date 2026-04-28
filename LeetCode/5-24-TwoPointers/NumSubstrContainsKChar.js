
const s = "bbacbaaa";
const k = 3;

const NumSubstrContainsKChar = () => {
  let count = 0;

  for (let i = 0; i < s.length; i++) {
    let map = new Map();

    for (let j = i; j < s.length; j++) {
      // correct frequency update
      map.set(s[j], (map.get(s[j]) || 0) + 1);

      // check if any char has exactly k frequency
      for (let val of map.values()) {
        if (val === k) {
          console.log(s.slice(i, j + 1)); // 👀 debug: see substrings
          count++;
          break;
        }
      }
    }
  }

  console.log("Total:", count);
};

NumSubstrContainsKChar();