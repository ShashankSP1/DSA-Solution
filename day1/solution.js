const sumofElments = (str) =>{
    let sum = 0;
    for(const n of str){
        sum += n;
    }
    return sum;
}
console.log(sumofElments([10, 20, 30, 40, 50]));