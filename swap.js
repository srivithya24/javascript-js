/**
 * Definition for singly-linked list node.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */

var swapPairs = function(head) {
    // 1. Create a dummy node to act as the predecessor of the head
    let dummy = new ListNode(0);
    dummy.next = head;
    let prev = dummy;

    // 2. Iterate while there are at least two nodes to swap
    while (prev.next !== null && prev.next.next !== null) {
        // Nodes to be swapped
        let first = prev.next;
        let second = first.next;

        // 3. Perform the swap by changing links
        first.next = second.next; // Node 1 points to Node 3
        second.next = first;      // Node 2 points to Node 1
        prev.next = second;       // Previous node now points to Node 2

        // 4. Move pointers forward for the next pair
        prev = first;
    }

    return dummy.next;
};
