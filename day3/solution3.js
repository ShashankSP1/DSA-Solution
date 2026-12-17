// const firstNonRepeatingChar = (str) =>{
//     for(let i=0; i< str.length; i++){
//         let isUnique = true;
//         for(let j=0; j<str.length; j++){
//             if(i !==j && str[i] === str[j]){
//                 isUnique = false;
//                 break;
//             }
//         }
//         if(isUnique) return str[i];
//     }
// }
// console.log(firstNonRepeatingChar("abababc"));

const firstNonRepeatingChar = (str) =>{
    const frequency = new Map();
    for(const i of str){
        frequency.set(i, (frequency.get(i) || 0)+1);
        }
    for(const i of str){
        if(frequency.get(i) === 1) return i;
    }
    return null;
}
console.log(firstNonRepeatingChar("abababc"));