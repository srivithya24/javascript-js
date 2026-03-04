/**
 * @param {number} n
 * @return {string[]}
 */
var generateParenthesis = function(n) {
    const result = [];

    // Helper function for backtracking
    function backtrack(currentString, openCount, closeCount) {
        // Base case: If the current string reaches the max length (2 * n)
        if (currentString.length === 2 * n) {
            result.push(currentString);
            return;
        }

        // Rule 1: Add an opening bracket if we haven't reached 'n'
        if (openCount < n) {
            backtrack(currentString + "(", openCount + 1, closeCount);
        }

        // Rule 2: Add a closing bracket only if it doesn't exceed opening brackets
        if (closeCount < openCount) {
            backtrack(currentString + ")", openCount, closeCount + 1);
        }
    }

    backtrack("", 0, 0);
    return result;
};
