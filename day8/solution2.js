// Frequency Counting using map

function FrequencyCount(arr){
    const frequency = new Map();
    for(const n of arr){
        // if(frequency[n]) frequency[n] = frequency[n]+1;
        // else frequency[n] =1;

        frequency.set(n, (frequency.get(n)|| 0)+1);
    }
    return frequency;
}
console.log(FrequencyCount([3, 2, 5, 4, 2, 6, 8, 5]));





