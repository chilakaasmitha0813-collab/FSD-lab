const Students = [
    { id: 1, name: "Ravi", age: 20 },
    { id: 2, name: "Kiran", age: 21 }
];


const newStudent = {
    id: 3,
    name: "ani",
    age: 22
};

Students.push(newStudent);

console.log("All students:", Students);


const studentReadID = 2;

const student = Students.find((stud) => stud.id === studentReadID);

if (student) {
    console.log(`Student with ID ${studentReadID}:`, student);
} else {
    console.log(`Student with ID ${studentReadID}: not found`);
}

const studentUpdateID = 3;

const updateStudent = {
    id: 3,
    name: "Sneha",
    age: 19
};

const studentUpdateIndex = Students.findIndex(
    (stud) => stud.id === studentUpdateID
);

if (studentUpdateIndex !== -1) {
    Students[studentUpdateIndex] = {
        ...Students[studentUpdateIndex],
        ...updateStudent
    };
} else {
    console.log(`Student with ID ${studentUpdateID}: not found`);
}

console.log("Updated students:", Students);

// DELETE
const studentDeleteId = 2;

const studentDeleteIndex = Students.findIndex(
    (stud) => stud.id === studentDeleteId
);

if (studentDeleteIndex !== -1) {
    const deletedStudent = Students.splice(studentDeleteIndex, 1);
    console.log("Deleted student:", deletedStudent[0]);
} else {
    console.log(`Student with ID ${studentDeleteId}: not found`);
}

console.log("Students after CRUD:", Students);