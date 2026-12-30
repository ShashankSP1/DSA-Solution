class QueueImplemenetion{
    constructor(){
        this.items = [];
        this.frontIndex = 0;
    }

    enqueue(element){
        return this.items.push(element);
    }

    dequeue(){
        if(this.isEmpty()){
            return "Queue is empty";
        }
        const item = this.items[this.frontIndex];
        delete this.items[this.frontIndex];
        this.frontIndex++;

        if(this.frontIndex > 100 && this.frontIndex*2 > this.items.length){
            this.items = this.items.slice((this.frontIndex));
            this.frontIndex = 0;
        }
        return item;
    }

    front(){
        if(this.isEmpty()){
            return "Queue is empty";
        }
        return this.items[this.frontIndex];
    }

    isEmpty(){
        return this.frontIndex >= this.items.length;
    }
}

const queue = new QueueImplemenetion();
queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);

queue.dequeue();
console.log(queue);

queue.enqueue(40);

queue.dequeue();

console.log(queue.front());
queue.isEmpty();

console.log(queue);
console.log(queue.items);

