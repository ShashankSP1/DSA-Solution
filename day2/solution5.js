function containDuplicates(arr){
    const seen = new Set();

    for(const num of arr){
        if(seen.has(num)){
            return true;
        }

        seen.add(num);
    }
    return false;
}

console.log(containDuplicates([10, 20, 10, 30, 50]));