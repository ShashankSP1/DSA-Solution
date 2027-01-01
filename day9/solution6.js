class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}
class LinkedList {
  constructor() {
    this.head = null;
  }
  insertAtEnd(element) {
    const newNode = new Node(element);
    if (this.head === null) {
      this.head = newNode;
      return;
    }
    let current = this.head;
    while (current.next !== null) {
      current = current.next;
    }
    current.next = newNode;
  }

  printList() {
    const values = [];
    let current = this.head;
    while (current !== null) {
      values.push(current.data);
      current = current.next;
    }
    console.log(values.join(" -> "));
  }

  insertAtBeginning(element) {
    const newNode = new Node(element);
    newNode.next = this.head;
    this.head = newNode;
  }

  deleteFromBeginning() {
    if (this.head === null) {
      return null;
    }
    const removed = this.head.data;
    this.head = this.head.next;
    return removed;
  }

  deleteFromEnd() {
    if (this.head === null) {
      return null;
    }
    if (this.head.next === null) {
      const removed = this.head.data;
      this.head = null;
      return removed;
    }
    let current = this.head;
    let previous = null;

    while (current.next !== null) {
      previous = current;
      current = current.next;
    }
    const removed = current.data;
    previous.next = null;
    return removed;
  }

  search(element) {
    let current = this.head;
    let index = 0;

    while (current !== null) {
      if (current.data === element) {
        return index;
      }
      current = current.next;
      index++;
    }
    return -1;
  }

  reverse() {
    let previous = null;
    let current = this.head;
    while (current !== null) {
      const next = current.next;
      current.next = previous;
      previous = current;
      current = next;
    }
    this.head = previous;
  }
}
const list = new LinkedList();
list.insertAtEnd(10);
list.insertAtEnd(20);
list.insertAtEnd(30);
list.insertAtEnd(40);
list.printList();

list.insertAtBeginning(5);

console.log(list);

let deleted = list.deleteFromBeginning();
console.log(deleted);

console.log(list.deleteFromEnd());

console.log("Index of 30 " + list.search(30));
console.log("Index of 10 " + list.search(10));

list.reverse();
console.log(list.printList());

