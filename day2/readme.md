Feature     |    Object            |     Map                
----------------------------------------------------------
Stores      | Key-value pairs      | Key-value pairs
Keys        | Strings and Symbols  | Any data type
Add value   | obj[key] = value     | map.set(key, value)
Read value  | obj[key]             | map.get(key)
Check key   | key in obj           | map.has(key)
Delete      | delete obj[key]      | map.delete(key)
Size        | Manual calculation   | map.size


Pattern 1 – Frequency counting

When a problem asks:
- How many times does each element occur?
- Which character occurs most frequently?
- Are two strings anagrams?
Think about: Map or object.

Pattern 2 – Duplicate detection

When a problem asks:
- Does an array contain duplicates?
- Have we seen this element before?
- Find repeated elements.
Think about: Set.

Pattern 3 – Fast lookup

When a problem asks:
- Does a particular value exist?
- Can we find a matching pair?
- Can we avoid repeatedly searching an array?
Think about: Map or Set.
