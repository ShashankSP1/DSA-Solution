// Map

const student = new Map();
student.set("name", "Rahul");
student.set("age", 23);
student.set("course", "JS");
student.set("name", 'Shashank');
student.set("name2", "S");
student.delete("name2");

console.log(student.get("name"));
console.log(student.has("age"));
console.log(student.size);
