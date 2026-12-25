function minSumSubArry(arr, k){
    let subArraySum = 0;
    for(let i=0; i<k; i++){
        subArraySum+=arr[i];
    }
    let minSum = subArraySum;

    for(let i=k; i<arr.length; i++){
        subArraySum = subArraySum - arr[i-k] + arr[i];
        minSum = Math.min(subArraySum, minSum);
    }
    return minSum;
}
console.log(minSumSubArry([3, 2, 1, 5, 6, 2, 8], 3));
