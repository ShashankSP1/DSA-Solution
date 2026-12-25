function palindrome(str){
    let isPalindrome = true;
    let left = 0;
    let right = str.length -1;
    while(left<right){
        if(str[left] !== str[right]){
            isPalindrome = false;
        }
        left++;
        right--;        
    }
    return isPalindrome;
}
console.log(palindrome('madam'));
console.log(palindrome('hello'));
console.log(palindrome('racecar'));
console.log(palindrome('a'));
