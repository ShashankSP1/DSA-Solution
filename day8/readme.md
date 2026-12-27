Hash Map stores information in Key value pairs.
->Used in frequency counting, lookup, & two sum

Set Store only unique values

1. Why do we use stack instead of normal array or Set for this problem for parantheses validation?
We use a Stack because it follows LIFO. In parantheses validation, the most recently opened bracket must be closed first. A stack allows us to push opening bracket and check the most recent opening bracket when a closing bracket appears.