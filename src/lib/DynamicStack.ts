/**
 * DynamicStack - Stack implementation using dynamic array resizing
 * Uses array copying for auto-expansion
 */
export class DynamicStack {
  private items: string[];
  private capacity: number;
  private top: number;

  constructor(initialCapacity: number = 10) {
    this.capacity = initialCapacity;
    this.items = new Array(this.capacity);
    this.top = -1;
  }

  /**
   * Push an element onto the stack
   * Automatically resizes if capacity is reached
   */
  push(item: string): void {
    if (this.top === this.capacity - 1) {
      this.resize();
    }
    this.items[++this.top] = item;
  }

  /**
   * Pop and return the top element
   * Returns undefined if stack is empty
   */
  pop(): string | undefined {
    if (this.isEmpty()) {
      return undefined;
    }
    return this.items[this.top--];
  }

  /**
   * Return the top element without removing it
   * Returns undefined if stack is empty
   */
  peek(): string | undefined {
    if (this.isEmpty()) {
      return undefined;
    }
    return this.items[this.top];
  }

  /**
   * Check if stack is empty
   */
  isEmpty(): boolean {
    return this.top === -1;
  }

  /**
   * Get current size of stack
   */
  size(): number {
    return this.top + 1;
  }

  /**
   * Resize the array by doubling capacity (similar to Arrays.copyOf)
   */
  private resize(): void {
    this.capacity *= 2;
    const newItems = new Array(this.capacity);
    for (let i = 0; i <= this.top; i++) {
      newItems[i] = this.items[i];
    }
    this.items = newItems;
  }
}
