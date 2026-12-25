Two pointer method

Given a sorted array of integers and a target value, find two numbers whose sum equals the target.

Example:
const arr = [1, 2, 4, 6, 8, 9];
const target = 10;

Expected output:
[1, 5]

Here, the output represents the indexes of the two elements: arr[1] = 2 and arr[5] = 9 would sum to 11, so let's correct the example target to 11.

For target 11, the expected output is:
[1, 5]

Hints
Initialize:
let left = 0;
let right = arr.length - 1;

Then calculate:
let sum = arr[left] + arr[right];

Think about these three conditions:
1. If sum === target, what should you return?
2. If sum < target, which pointer should move?
3. If sum > target, which pointer should move?
Your task: Implement twoSumSorted(arr, target) in JavaScript.

Expected output for the example is [1, 5].