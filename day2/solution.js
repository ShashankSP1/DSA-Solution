const arr = [10, 20, 10, 30, 20, 10];
const frequency = {};

// for(const num of arr){
//     if(frequency[num]){
//         frequency[num]++;
//     }
//     else{
//         frequency[num] = 1;
//     }
// }

for(const n of arr) frequency[n]=(frequency[n] || 0)+1;
console.log(frequency);
