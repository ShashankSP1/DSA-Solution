function insertionSort(arr){
    let subArray = [];
    for(let i=0; i<arr.length; i++){
        let key = arr[i];
        let j = subArray.length -1;
        while(j>=0 && subArray[j]>key){
            subArray[j+1]= subArray[j];
            j--;
        }
        subArray[j+1] = key;
    }
    return subArray;
}
console.log(insertionSort([5, 3, 2, 7, 1, 6]));

