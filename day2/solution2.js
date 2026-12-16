// const frequency = new Map();

// frequency.set(10, 3);
// frequency.set(20, 2);
// frequency.set(30, 1);

// console.log(frequency);

// const numbers = new Set([10, 20, 10, 30, 20]);
// function findDuplicates(arr){
//     const seen = new Set();
//     const duplicates = new Set();

//     for(const n of arr){
//         if(seen.has(n)){
//             duplicates.add(n);
//         }
//         else{
//             seen.add(n);
//         }
//     }
//     return [...duplicates];
// }
// console.log(numbers.size);

const arr = [1, 2, 2, 3, 1, 1, 4];
const frequency = new Map();

for (const n of arr) {
  frequency.set(n, (frequency.get(n) || 0) + 1);
}
console.log(frequency);
