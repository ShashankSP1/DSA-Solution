//variable Size sliding window

const longestSubStr = (str) =>{
    const set = new Set();
    let left = 0;
    let maxLen =0;
    for(let right=0; right<str.length; right++){
        while(set.has(str[right])){
            set.delete(str[left]);
            left++;
        }
        set.add(str[right]);

        maxLen = Math.max(maxLen, right-left+1);
    }
    return maxLen;
}

console.log(longestSubStr('pwwkew'));
