export const CIRCULAR_BUFFER_SIZE = 900; // 30s * 30fps

export class CircularBuffer {
  constructor(size) {
    this.buffer = new Float32Array(size);
    this.size = size;
    this.pointer = 0;
    this.filled = false;
  }

  push(value) {
    this.buffer[this.pointer] = value;
    this.pointer = (this.pointer + 1) % this.size;
    if (this.pointer === 0) {
      this.filled = true;
    }
  }

  getValues() {
    // Return values in correct order
    if (!this.filled) {
      return this.buffer.slice(0, this.pointer);
    }
    const part1 = this.buffer.slice(this.pointer);
    const part2 = this.buffer.slice(0, this.pointer);
    const result = new Float32Array(this.size);
    result.set(part1);
    result.set(part2, part1.length);
    return result;
  }
  
  isFull() {
      return this.filled;
  }
  
  reset() {
      this.pointer = 0;
      this.filled = false;
      this.buffer.fill(0);
  }
}
