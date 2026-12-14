const arr = [10, 20, 10, 30, 20, 10];

const frequency = new Map();

for(const n of arr){
    frequency.set(n, (frequency.get(n) || 0)+1);
}
console.log(frequency);