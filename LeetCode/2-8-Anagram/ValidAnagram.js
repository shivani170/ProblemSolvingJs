/**
 *
 * @param {String []} s
 * @param {String []} t
 * @return {boolean}
 */

const findValidAnagram = (s, t) => {
  let match = false;

  if (s.length === t.length) {
    const sMap = new Set(s);
    const tMap = new Set(t);
    const s1 = [...sMap];
    console.log(s1)
    const t1 = [...tMap];

    for (let j = 0; j < t1.length; j++) {
      if (s1.includes(t1[j])) {
        match = true;
      }

      else {match = false;}
      if (!match) return match;
    }
  }
  return match;
};

console.log(findValidAnagram(["c", 'a', "a", "r", "t"], ["t", "a", "r", "c"]));
