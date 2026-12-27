const twoSum = (arr, target) => {
    const map = new Map();
    for(let i=0; i<arr.length; i++){
        let compl = target - arr[i];
        if(map.has(compl)){
            return [map.get(compl), i];
        }
        map.set(arr[i], i);
    }
    return null;
}
console.log(twoSum([4, 5, 2, 10, 8], 12));