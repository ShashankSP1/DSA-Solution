function binarySerach(arr, target){
    let low = 0;
    let high = arr.length-1;
    while(low<=high){
        let mid = Math.floor((low+high)/2);

        if(arr[mid] === target){
            return mid;
        }
        else if(arr[mid]< target){
            low = mid+1;
        }
        else{
            high = mid-1;
        }
    }
    return -1;
}
console.log(binarySerach([5, 10, 15, 20, 25, 30, 35, 40], 70));
