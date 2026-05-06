// printerQueue.js

// ------------------ Queue Class ------------------
class Queue {
  constructor() {
    this.items = [];
  }

  enqueue(item) {
    this.items.push(item);
  }

  dequeue() {
    if (this.isEmpty()) return null;
    return this.items.shift();
  }

  peek() {
    return this.isEmpty() ? null : this.items[0];
  }

  isEmpty() {
    return this.items.length === 0;
  }

  print() {
    if (this.isEmpty()) {
      console.log("Queue is empty");
    } else {
      console.log(this.items);
    }
  }
}

// ------------------ PrinterQueue Class ------------------
class PrinterQueue {
  constructor() {
    this.queue = new Queue();
  }

  addJob(name, pages) {
    const job = { name, pages };
    console.log(`Added job: ${name} (${pages} pages)`);
    this.queue.enqueue(job);
  }

  processJob() {
    if (this.queue.isEmpty()) {
      console.log("No jobs to process");
      return;
    }

    const job = this.queue.dequeue();
    console.log(`Processing job: ${job.name} (${job.pages} pages)`);
  }

  nextJob() {
    const job = this.queue.peek();
    if (!job) {
      console.log("No upcoming jobs");
    } else {
      console.log(`Next job: ${job.name} (${job.pages} pages)`);
    }
  }

  printQueue() {
    console.log("Current Queue:");
    this.queue.print();
  }
}

// ------------------ Test Simulation ------------------
const printer = new PrinterQueue();

// Add jobs
printer.addJob("Alice", 5);
printer.addJob("Bob", 10);
printer.addJob("Charlie", 3);

// Show queue
printer.printQueue();

// Check next job
printer.nextJob();

// Process jobs
printer.processJob();
printer.processJob();

// Show queue again
printer.printQueue();

// Process remaining jobs
printer.processJob();
printer.processJob();
