
import { DSMode, TheorySection, Challenge } from './types';

export const SYLLABUS_TOPICS = [
  { id: DSMode.ARRAY, label: 'Arrays', subtopics: ['1D Operations', '2D Matrix', 'Sparse Matrix', 'Merge/Reverse'] },
  { id: DSMode.STACK, label: 'Stacks', subtopics: ['Push/Pop/Peek', 'Infix to Postfix', 'Postfix Eval', 'Prefix'] },
  { id: DSMode.QUEUE, label: 'Queues', subtopics: ['Simple Queue', 'Circular Queue', 'Priority Queue', 'Deque'] },
  { id: DSMode.LINKED_LIST, label: 'Linked Lists', subtopics: ['Singly', 'Doubly', 'Circular', 'Header'] },
  { id: DSMode.TREE, label: 'Trees', subtopics: ['Binary Tree', 'BST', 'Traversals', 'Threaded'] },
  { id: DSMode.GRAPH, label: 'Graphs', subtopics: ['BFS Traversal', 'DFS Traversal', 'Adjacency Matrix'] },
  { id: DSMode.HASHING, label: 'Hashing', subtopics: ['Hash Tables', 'Collision Handling', 'Probing'] },
];

export const CHALLENGES: Challenge[] = [
  {
    id: 1,
    title: "Array Novice",
    description: "Insert 3 elements into a 1D Array to understand memory allocation.",
    mode: DSMode.ARRAY,
    requiredAction: 'INSERT',
    requiredCount: 3,
    xpReward: 100,
    unlocks: 2
  },
  {
    id: 2,
    title: "Matrix Architect",
    description: "Update 2 cells in the 2D Matrix to learn grid positioning.",
    mode: DSMode.ARRAY,
    requiredAction: 'UPDATE',
    requiredCount: 2,
    xpReward: 150,
    unlocks: 3
  },
  {
    id: 3,
    title: "Stack Builder",
    description: "Push 5 items onto the Stack. Don't let it overflow!",
    mode: DSMode.STACK,
    requiredAction: 'PUSH',
    requiredCount: 5,
    xpReward: 200,
    unlocks: 4
  },
  {
    id: 4,
    title: "Stack Cleaner",
    description: "Pop 3 items from the Stack to understand LIFO.",
    mode: DSMode.STACK,
    requiredAction: 'POP',
    requiredCount: 3,
    xpReward: 100,
    unlocks: 5
  },
  {
    id: 5,
    title: "Queue Line Up",
    description: "Enqueue 4 people into the ticket line.",
    mode: DSMode.QUEUE,
    requiredAction: 'ENQUEUE',
    requiredCount: 4,
    xpReward: 150,
    unlocks: 6
  },
  {
    id: 6,
    title: "Linked List Chainer",
    description: "Insert 3 nodes to create a chain of data.",
    mode: DSMode.LINKED_LIST,
    requiredAction: 'INSERT',
    requiredCount: 3,
    xpReward: 250,
    unlocks: 7
  },
  {
    id: 7,
    title: "Tree Planter",
    description: "Insert 5 nodes into the Binary Search Tree.",
    mode: DSMode.TREE,
    requiredAction: 'INSERT',
    requiredCount: 5,
    xpReward: 300,
    unlocks: 8
  },
   {
    id: 8,
    title: "Graph Explorer",
    description: "Connect 3 edges between nodes.",
    mode: DSMode.GRAPH,
    requiredAction: 'INSERT', // Mapping Add Edge to Insert
    requiredCount: 3,
    xpReward: 300,
    unlocks: 9
  },
   {
    id: 9,
    title: "Hash Master",
    description: "Insert 5 keys into the Hash Table.",
    mode: DSMode.HASHING,
    requiredAction: 'INSERT',
    requiredCount: 5,
    xpReward: 400
  }
];

export const THEORY_DATA: Record<string, TheorySection> = {
  [DSMode.ARRAY]: {
    title: 'Array Data Structure',
    definition: 'An array is like a row of lockers. Each locker has a number (index), and you can put one item in each locker. All items must be of the same type.',
    advantages: [
      'Fast Access: You can grab any item instantly if you know its index number.',
      'Easy to create and use.',
      'Memory Efficient: Stores data tightly packed together.'
    ],
    limitations: [
      'Fixed Size: Once you buy 10 lockers, you can’t easily add an 11th one.',
      'Slow Insert/Delete: To remove an item from the middle, you have to shift everyone else over.'
    ],
    applications: [
      'Storing lists of data (e.g., songs in a playlist).',
      'Image processing (images are grids of pixels).',
      'Building blocks for other structures like Heaps and Hash Tables.'
    ],
    complexity: { time: 'Access: O(1), Search: O(n)', space: 'O(n)' }
  },
  [DSMode.STACK]: {
    title: 'Stack (LIFO)',
    definition: 'A Stack is like a pile of plates. You can only add a new plate to the top (Push) or take the top plate off (Pop). The last one in is the first one out.',
    advantages: [
      'Simple to implement.',
      'Efficient for managing "Undo" operations.',
      'Fast adding and removing from the top.'
    ],
    limitations: [
      'Restricted Access: You can’t reach the bottom plate without removing all the top ones first.',
      'Fixed memory size in array implementation.'
    ],
    applications: [
      'Undo/Redo features in text editors.',
      'Browser history (Back button).',
      'Solving mathematical expressions.'
    ],
    complexity: { time: 'Push/Pop: O(1)', space: 'O(n)' }
  },
  [DSMode.QUEUE]: {
    title: 'Queue (FIFO)',
    definition: 'A Queue is like a line of people waiting for a bus. The person who arrives first gets on first (Enqueue), and leaves first (Dequeue).',
    advantages: [
      'Fairness: First come, first served.',
      'Handles data in the exact order it was received.'
    ],
    limitations: [
      'Access is limited to the front and back only.',
      'In a simple queue, space can be wasted unless you use a Circular Queue.'
    ],
    applications: [
      'Printer jobs (documents print in order).',
      'Customer support call lines.',
      'CPU task scheduling.'
    ],
    complexity: { time: 'Enqueue/Dequeue: O(1)', space: 'O(n)' }
  },
  [DSMode.LINKED_LIST]: {
    title: 'Linked List',
    definition: 'A Linked List is like a treasure hunt. Each item holds a value and a clue (pointer) to where the next item is buried.',
    advantages: [
      'Dynamic Size: Can grow or shrink easily.',
      'Fast Insert/Delete: You just change the pointers, no need to shift items.'
    ],
    limitations: [
      'Slow Access: To find the 10th item, you must follow the clues from the 1st item.',
      'Uses more memory because of the extra pointers.'
    ],
    applications: [
      'Music players (Next/Previous song).',
      'Image viewer slideshows.',
      'Browser navigation (Forward/Back).'
    ],
    complexity: { time: 'Insert/Delete: O(1) (ref)', space: 'O(n)' }
  },
  [DSMode.TREE]: {
    title: 'Tree & Binary Tree',
    definition: 'A Tree is like a family tree or a corporate hierarchy. There is one root at the top, and it branches out to children nodes. A Binary Tree has at most 2 children per node.',
    advantages: [
      'Hierarchical: Great for representing relationships (folders, subfolders).',
      'Efficient Searching: Binary Search Trees (BST) allow fast lookups.'
    ],
    limitations: [
      'Complex to implement compared to arrays.',
      'Performance degrades if the tree becomes unbalanced (like a long line).'
    ],
    applications: [
      'File systems on computers.',
      'HTML DOM structure of websites.',
      'Auto-correct and spell checkers.'
    ],
    complexity: { time: 'Search/Insert: O(log n)', space: 'O(n)' }
  },
  [DSMode.GRAPH]: {
    title: 'Graph Data Structure',
    definition: 'A Graph is a network of dots (nodes) connected by lines (edges). It can represent cities connected by roads, or friends on social media.',
    advantages: [
      'Universal: Can model almost any relationship or network.',
      'Powerful algorithms exist for finding shortest paths (GPS).'
    ],
    limitations: [
      'Can use a lot of memory.',
      'Algorithms like finding the shortest path can be slow on huge graphs.'
    ],
    applications: [
      'Google Maps (finding routes).',
      'Social Networks (Facebook friends, LinkedIn connections).',
      'Internet routing.'
    ],
    complexity: { time: 'BFS/DFS: O(V+E)', space: 'O(V)' }
  },
  [DSMode.HASHING]: {
    title: 'Hashing & Hash Tables',
    definition: 'Hashing is like a library filing system. A magic formula (Hash Function) takes a book title and tells you exactly which shelf (Index) it belongs to.',
    advantages: [
      'Super Fast: Can find, add, or remove items in constant time O(1) on average.',
      'Keys can be anything (names, text), not just numbers.'
    ],
    limitations: [
      'Collisions: Sometimes two items want the same shelf.',
      'Ordering: Data is not stored in any specific order (like sorted).'
    ],
    applications: [
      'Database indexing.',
      'Storing passwords (securely hashed).',
      'Caching (saving recent data for quick access).'
    ],
    complexity: { time: 'Search/Insert: O(1) (avg)', space: 'O(n)' }
  }
};

export const SAMPLE_CODE = {
  [DSMode.ARRAY]: `// Linear Search
function search(arr, target) {
  for(let i=0; i<arr.length; i++) {
    if(arr[i] === target) return i;
  }
  return -1;
}`,
  [DSMode.STACK]: `// Stack Implementation
class Stack {
  constructor() { this.items = []; }
  push(element) { this.items.push(element); }
  pop() { return this.items.pop(); }
  peek() { return this.items[this.items.length - 1]; }
}`,
  [DSMode.QUEUE]: `// Queue Enqueue
function enqueue(q, item) {
  if (isFull(q)) return overflow;
  q.rear = (q.rear + 1) % q.capacity;
  q.array[q.rear] = item;
  q.size++;
}`,
  [DSMode.LINKED_LIST]: `// Reverse Linked List
function reverse(head) {
  let prev = null, current = head, next = null;
  while (current != null) {
    next = current.next;
    current.next = prev;
    prev = current;
    current = next;
  }
  return prev;
}`,
  [DSMode.TREE]: `// Inorder Traversal
function inorder(node) {
  if (node === null) return;
  inorder(node.left);
  print(node.data);
  inorder(node.right);
}`,
  [DSMode.GRAPH]: `// BFS Traversal
function bfs(startNode) {
  let visited = new Set();
  let queue = [startNode];
  visited.add(startNode);
  while (queue.length > 0) {
    let node = queue.shift();
    print(node);
    for (let neighbor of getNeighbors(node)) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }
}`,
  [DSMode.HASHING]: `// Hash Function
function hash(key, size) {
  let total = 0;
  for (let char of key) {
    total += char.charCodeAt(0);
  }
  return total % size;
}`
};
