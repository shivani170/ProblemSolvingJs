class StackImplWithArray {
  constructor(size = 100) {
    this.arr = [];
    this.maxSize = size;
    this.topIndex = -1;
  }

  isEmpty = () => {
    return this.topIndex === -1;
  };

  push = (n) => {
    if (this.topIndex >= this.maxSize - 1) {
      console.log("Stack Overflow");
      return;
    }
    this.topIndex += 1;
    this.arr[this.topIndex] = n;
    return this.arr;
  };

  pop = () => {
    if (this.isEmpty()) {
      console.log("No element");
      return;
    }
    const removed = this.arr[this.topIndex];
    this.arr.length = this.topIndex;
    this.topIndex -= 1;
    return removed;
  };

  top = () => {
    if (this.isEmpty()) return undefined;
    return this.arr[this.topIndex];
  };

  size = () => {
    return this.topIndex + 1;
  };

  print = () => {
    console.log(this.arr.slice(0, this.topIndex + 1));
  };
}

const stack = new StackImplWithArray();
stack.push(10);
stack.push(20);
stack.push(30);

stack.print(); // [ 10, 20, 30 ]

console.log(stack.top()); // 30

console.log(stack.pop()); // 30
console.log(stack.pop()); // 20
stack.print();