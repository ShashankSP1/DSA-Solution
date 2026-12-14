// const numbers = new Set([10, 20, 10, 30, 20]);

// console.log(numbers);

// const numbers = new Set();
// numbers.add(10);
// console.log(numbers);
// numbers.add(20);
// console.log(numbers);
// console.log(numbers.has(10));
// numbers.delete(20);
// console.log(numbers);
// console.log(numbers.size);

function findDuplicates(arr){
    const seen = new Set();
    const duplicates = new Set();

    for(const num of arr){
        if(seen.has(num)){
            duplicates.add(num);
        }
        else{
            seen.add(num);
        }
    }
    return [...duplicates];
}
console.log(findDuplicates([10, 20, 30, 10, 40, 20]));
