const frequencyOfString = (str) => {
    let frequency = new Map();

    for(const n of str){
        frequency.set(n, (frequency.get(n) || 0) + 1);
    }
    return frequency;
}
console.log(frequencyOfString('Javascript'));