let students = [
    {
        name: "Rahul",
        marks: 85,
        branch: "CSE"
    },

    {
        name: "Priya",
        marks: 92,
        branch: "IT"
    },

    {
        name: "Aman",
        marks: 45,
        branch: "CSE"
    },

    {
        name: "Sneha",
        marks: 78,
        branch: "ECE"
    }
];

// Display all students

students.forEach(student => {

    console.log(student.name);
    console.log(student.marks);

});

// Find students who scored above 75

let toppers = students.filter(student => {
    return student.marks > 75;
});

console.log("Top Students:", toppers);

// Find a particular student

let selected = students.find(student => {
    return student.name === "Sneha";
});

console.log("Selected Student:", selected);