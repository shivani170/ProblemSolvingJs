
export const NumSubstringAll3Char = () => {

  let count = 0;
  let l = 0;
  let map = { a: 0, b: 0, c: 0 };

  for (let r = 0; r < s.length; r++) {
    map[s[r]]++;

    // shrink window while valid
    while (map['a'] > 0 && map['b'] > 0 && map['c'] > 0) {
      count += (s.length - r); // key trick

      map[s[l]]--;
      l++;
    }
  }

  return count;
}
NumSubstringAll3Char()