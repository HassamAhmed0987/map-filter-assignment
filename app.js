let students = [
  { id: 1, name: "Ali", age: 18, marks: 85, isPresent: true },
  { id: 2, name: "Ahmad", age: 20, marks: 45, isPresent: false },
  { id: 3, name: "Zubair", age: 19, marks: 72, isPresent: true },
  { id: 4, name: "Sara", age: 21, marks: 95, isPresent: true },
  { id: 5, name: "Hina", age: 17, marks: 55, isPresent: false }
];
// ==================================================
        //  Q1: Get All Student Names
// ==================================================
let studentsName = students.map(student => student.name)
console.log(studentsName);
console.log("=========================================================================");

// ==================================================
        //  Q2: Get All Student Marks
// ==================================================
let studentsMarks = students.map(student => student.marks)
console.log(studentsMarks);
console.log("=========================================================================");
// ==================================================
        //  Q3: Add Pass/Fail Result
// ==================================================
let passOrFailStudents = students.map((student => {
    student.result = student.marks >= 50 ? "Pass" : "Fail"
    return student
}))
console.log(passOrFailStudents);
console.log("=========================================================================");
// ==================================================
        //  Q4: Convert Names to Uppercase
// ==================================================
let upperCaseNames = students.map(student => student.name.toUpperCase())
console.log(upperCaseNames);
console.log("=========================================================================");
// ==================================================
        //  Q5: Get Only Present Studentss
// ==================================================
let presentStudents = students.filter(student => student.isPresent)
console.log(presentStudents);
console.log("=========================================================================");
// ==================================================
        //  Q6: Get Only Passed Students
// ==================================================

let passedStudents = students.filter(student => student.marks >= 50)
console.log(passedStudents);
console.log("=========================================================================");
// ==================================================
        //  Q7: Get Only Failed Students
// ==================================================

let failedStudents = students.filter(student => student.marks < 50)

console.log(failedStudents);
console.log("=========================================================================");

// ==================================================
        //  Q8: Students Older Than 18
// ==================================================
let adultStudents = students.filter(student => student.age > 18)

console.log(adultStudents);
console.log("=========================================================================");

// ==================================================
        //  Q9: Get Names of Passed Students
// ==================================================
let passedStudentsNames = students.filter(student => student.marks >= 50).map(student => student.name)

console.log(passedStudentsNames);
console.log("=========================================================================");

// =============================================================
        //  Q10: Get Names of Absent Students in Uppercase
// =============================================================
let absentStudents = students.filter(student => student.isPresent === false).map(student => student.name.toUpperCase())
console.log(absentStudents);
console.log("=========================================================================");

// ==================================================
        //  Q11: Get IDs of Present Students
// ==================================================
let presentStudentId = students.filter(student => student.isPresent).map(student => student.id)

console.log(presentStudentId);
console.log("=========================================================================");

// =================================================================
        //  Q12: Difference Between map() and filter()
// =================================================================
console.log("Difference between map() and filter()");
console.log("map() is a higher order array method is used to create copy array and modifiy each item of array without skip of any item because length is always orignal");
console.log("filter() is a higher order array method to create copy and skip those item behalf of conditions and always check boolean value if  true then add the value of array");
console.log("=========================================================================");
// =================================================================
        //  Q13: Why does map() always return an array?()
// =================================================================
console.log(`Q13: Why does map() always return an array?() 
Answer: ??????` );

// ????????















