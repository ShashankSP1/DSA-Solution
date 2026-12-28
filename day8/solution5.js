function paranthesesValid(str){
    let stack = [];
    const pairs = {
        ')': '(',
        '}': '{',
        ']': '['
    };
    for(let i=0; i<str.length; i++){
        let c = str[i];
        if(c === '(' || c === '{' || c === '['){
            stack.push(c);
        }
        else if(c === ')' || c === ']' || c === '}'){
            if(stack.length === 0 || stack[stack.length -1] !== pairs[c]){
            return false;
        }
        stack.pop();
    }
    }
    return stack.length === 0;
}
console.log(paranthesesValid('()'));
