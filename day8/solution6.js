class MinStack{
    constructor(){
        this.mainStack = [];
        this.minStack = [];
    }
    push(val){
        this.mainStack.push(val);
        if(this.minStack.length === 0 || val<= this.minStack[this.minStack.length -1]){
            this.minStack.push(val);
        }
    }
    pop(){
        if(this.mainStack.length === 0){
            return null;
        }
        const removed = this.mainStack.pop();
        if(removed === this.minStack[this.minStack.length -1]){
            this.minStack.pop();
        }
        return removed;
    }
    top(){
        if(this.mainStack.length === 0){
            return null;
        }
        return this.mainStack[this.mainStack.length -1];
    }
    getMin(){
        if(this.minStack.length === 0){
            return null
        }
        return this.minStack[this.minStack.length -1];
    }
}

const stack = new MinStack();
stack.push(6);
stack.push(4);
stack.push(8);
stack.push(2);
stack.push(2);
console.log(stack);
console.log("top:", stack.top());
console.log("min", stack.getMin());

stack.pop();
stack.pop();
console.log("top after pop:", stack.top());
console.log("min after pop:", stack.getMin());
