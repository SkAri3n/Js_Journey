const student = {
    fullName: "sagar kumar",
    age: 21,
    cgpa: 8.2,
    ispass: true,
};

function incrementAge() {
    student.age += 1;
}

function getStudentInfo() {
    return student;
}

export { student, incrementAge, getStudentInfo };