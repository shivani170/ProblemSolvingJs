class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class SinglyLinkedList {
  constructor() {
    this.head = null;
  }

  // To Insert first node
  // Return: NA
  // Params: data
  addNode = (data) => {
    const newNode = new Node(data); // {SinglyLinkedList: { data: data, next: null } }
    if (!this.head) {
      this.head = newNode;
    } else {
      let tailPointer = this.head;
      while (tailPointer.next !== null) {
        tailPointer = tailPointer.next;
      } // Mention breaking condition
      tailPointer.next = newNode;
    }
    return `Added node with value: ${data}`;
  };

  // To add first node
  // Return: NA
  // Params: data
  addFirstNode = (data) => {
    const newNode = new Node(data); // {SinglyLinkedList: { data: data, next: null } }
    if (!this.head) {
      this.head = newNode;
      return;
    }

    this.head = newNode;
    newNode.next = this.head;
  };

  // Return: number
  // Params: NA
  size = () => {
    let count = 0;
    if (!this.head) {
      return;
    }
    let current = this.head;
    while (current) {
      count++;
      current = current.next;
    }
  };

  // To add last node
  // Return: NA
  // Params: data
  addLastNode = (data) => {
    if (!this.head) return;
    let current = this.head;
    const newNode = new Node(data); // {SinglyLinkedList: { data: data, next: null } }
    while (current) {
      current = current.next;
    }
    current.next = newNode;
  };

  // Insert at index
  // Return: NA
  // Params: index, data

  addAt = (index, data) => {
    if (index < 0 || index > this.size()) {
      return "Invalid";
    }
    const newNode = new Node(data); // {SinglyLinkedList: { data: data, next: null } }
    if (index === 0) {
      this.head = newNode;
      return;
    }
    for (let i = 0; i < index - 1; i++) {
      newNode.next = current.next;
      current.next = newNode;
    }
  };

  // Remove at top
  // Return: NA
  // Params: NA
  removeAtTop = () => {
    if (!this.head) return;
    this.head = this.head.next;
  };

  // Remove at end
  // Return: NA
  // Params: NA
  removeAtEnd = () => {
    if (!this.head) return;
    let current = this.head;
// WHY??
    // while (current.next.next){
    //   current = current.next
    // }
    // current.next = null;

    while (current.next) {
      current.next = null;
    }
  };

  // Remove at index
  // Return: NA
  // Params: data
  removeAt = (index) => {
    if (index < 0 || index > this.size()) {
      return "Invalid";
    }
    if (!this.head) return;

    const newNode = new Node(data); // {SinglyLinkedList: { data: data, next: null } }
    if (index === 0) {
      this.head = this.head.next;
      return;
    }
    
    let current = this.head

    for (let i = 0; i < index - 1 && current.next.next; i++) {
      current = current.next
    }
    current.next = current.next.next
  };

  //Clear the list
  clearList = () => {
    cl
  }

  // Print the list
  printList() {
    let currentNode = this.head;
    if (!this.head) return null;
    let output = "";
    while (currentNode !== null) {
      output += currentNode.data;
      currentNode = currentNode.next;
    }
    return output;
  }
}

module.exports = SinglyLinkedList;
