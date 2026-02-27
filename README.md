# Logic Flow Mapper

## Overview
A recursive logic builder that allows users to create nested if-then conditions with real-time validation against invalid logic loops.

## Architecture
The application uses a normalized graph structure where each logic block is represented as a node that references its children by ID. This approach enables efficient updates, flexible linking between nodes, and scalable recursive rendering.

## Cycle Detection
Cycle detection is implemented using Depth-First Search (DFS) with a recursion stack. A logic loop is detected when a node is revisited within the same traversal path, and the UI is immediately updated to reflect the invalid state.

## State Management
State is managed using a reducer combined with React Context to ensure predictable updates and stable performance as the logic tree grows in depth.

## Testing the App
1. Add nested logic nodes using the "Add Child" button.
2. Observe recursive rendering as the depth of the logic tree increases.
3. Modify the structure to introduce invalid logic loops and observe real-time validation.
4. When a loop is detected, the UI visually flags the invalid logic and disables the "Simulate Logic" action.