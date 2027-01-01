class Node{
    constructor(data){
        this.data = data;
        this.next = null;
    }
}

const first = new Node(100);
const second = new Node(200);
const third = new Node(300);

first.next = second;
second.next = third;

console.log(first.data);
console.log(first.next.data);
console.log(first.next.next.data);
console.log(first.next.next.next);