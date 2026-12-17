const isAnagram = (str1, str2) => {
  if(str1.length !== str2.length) return false;

  const frequency1 = new Map();
  const frequency2 = new Map();

  for (const n of str1) {
    frequency1.set(n, (frequency1.get(n) || 0) + 1);
  }
  for (const m of str2) {
    frequency2.set(m, (frequency2.get(m) || 0) + 1);
  }

  if (frequency1.size !== frequency2.size) return false;
  for(const [key, count] of frequency1){
    if(frequency2.get(key) !== count) return false;
  }
  return true;
};
console.log(isAnagram("listen", "silent"));
console.log(isAnagram("hello", "world"));
console.log(isAnagram("anagram", "nagaram"));
