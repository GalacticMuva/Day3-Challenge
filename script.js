const students = [
  { id: 1, name: "Alice", age: 22, courses: ["HTML", "CSS"], active: true, grade: 85 },
  { id: 2, name: "Bob", age: 28, courses: ["JS", "React"], active: false, grade: 92 },
  { id: 3, name: "Charlie", age: 24, courses: ["HTML", "JS"], active: true, grade: 78 },
  { id: 4, name: "Diana", age: 30, courses: ["Node", "Supabase"], active: true, grade: 95 },
  { id: 5, name: "Ethan", age: 19, courses: ["CSS", "Bootstrap"], active: false, grade: 60 },
  { id: 6, name: "Fiona", age: 26, courses: ["JS", "Git"], active: true, grade: 88 }
];


// Part 1

// 1. Log Names
students.forEach(student => console.log(student.name));

// 2. Greetings
students.forEach(student => console.log(`Hello ${student.name}, welcome to review week!`));

// 3. Grade Alert
students.forEach(student => console.log(`Student ${student.name} has a grade of ${student.grade}`));

// 4. Count Courses
let totalCourses = 0;
students.forEach(student => {
    totalCourses += student.courses.length;
});
console.log("Total courses taken combined:", totalCourses);


// Part 2
// 5. Uppercase Names
const upperNames = students.map(student => student.name.toUpperCase());
console.log(upperNames);

// 6. Summary Strings
const summaryStrings = students.map(student => `${student.name} is ${student.age} years old`);
console.log(summaryStrings);

// 7. Grade Boost
const boostedGrades = students.map(student => student.grade + 5);
console.log(boostedGrades);

// 8. HTML List
const htmlList = students.map(student => `<li>${student.name}</li>`);
console.log(htmlList);


// Part 3
// 9. Active Only
const activeStudents = students.filter(student => student.active);
console.log(activeStudents);

// 10. High Achievers
const highAchievers = students.filter(student => student.grade > 90);
console.log(highAchievers);

// 11. Adults
const adults = students.filter(student => student.age >= 25);
console.log(adults);

// 12. JS Fans
const jsFans = students.filter(student => student.courses.includes("JS"));
console.log(jsFans);``