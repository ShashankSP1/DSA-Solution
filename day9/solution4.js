class StackQueueCombined {
  constructor() {
    this.queue = [];
  }

  push(element) {
    this.queue.push(element);

    for (let i = 0; i < this.queue.length - 1; i++) {
      this.queue.push(this.queue.shift());
    }
  }

  pop(){
    if(this.queue.length === 0){
        return null;
    }
    return this.queue.shift();
  }

  top(){
    if(this.queue.length === 0){
        return null;
    }
    return this.queue[0];
  }

  isEmpty(){
    return this.queue.length === 0;
  }
}

const obj = new StackQueueCombined();

obj.push(10);
obj.push(20);
obj.push(30);
console.log(obj);
console.log(obj.pop());
console.log("Top: "+obj.top());
console.log("is Empty: "+obj.isEmpty());