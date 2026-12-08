
const resultForm = document.getElementById("resultForm");
const studentName = document.getElementById("studentName");
const studentId = document.getElementById("studentId");

const english = document.getElementById("english");
const math = document.getElementById("math");
const computer = document.getElementById("computer");

const message = document.getElementById("message");
const summary = document.getElementById("summary");
const resultTable = document.getElementById("resultTable");

const searchInput = document.getElementById("searchInput");
const gradeFilter = document.getElementById("gradeFilter");

let students = JSON.parse(localStorage.getItem("students")) || [];

function calculateGrade(average) {

    if (average >= 80) {
        return "A+";
    }
    else if (average >= 70) {
        return "A";
    }
    else if (average >= 60) {
        return "A-";
    }
    else if (average >= 50) {
        return "B";
    }
    else if (average >= 40) {
        return "C";
    }
    else {
        return "F";
    }
}

function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}

function displayStudents(data = students) {

    resultTable.innerHTML = "";

    data.forEach(function(student) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.id}</td>
            <td>${student.total}</td>
            <td>${student.average.toFixed(2)}</td>
            <td>${student.grade}</td>
            <td>
                <button onclick="deleteStudent('${student.id}')">
                    Delete
                </button>
            </td>
        `;

        resultTable.appendChild(row);
    });

    calculateClassAverage();
}

resultForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = studentName.value.trim();
    const id = studentId.value.trim();

    const eng = Number(english.value);
    const mat = Number(math.value);
    const comp = Number(computer.value);

    if (
        name === "" ||
        id === "" ||
        english.value === "" ||
        math.value === "" ||
        computer.value === ""
    ) {
        message.textContent = "Please fill in all fields!";
        return;
    }

    if (
        !Number.isFinite(eng) || eng < 0 || eng > 100 ||
        !Number.isFinite(mat) || mat < 0 || mat > 100 ||
        !Number.isFinite(comp) || comp < 0 || comp > 100
    ) {
        message.textContent = "Marks must be between 0 and 100!";
        return;
    }

    if (!/^[a-zA-Z ]+$/.test(name)) {
        message.textContent = "Please enter a valid student name!";
        return;
    }

    const duplicate = students.find(function(student) {
        return student.id.toLowerCase() === id.toLowerCase();
    });

    if (duplicate) {
        message.textContent = "Student ID already exists!";
        return;
    }

    const total = eng + mat + comp;

    const average = total / 3;

    const grade = calculateGrade(average);

    const student = {
        name: name,
        id: id,
        english: eng,
        math: mat,
        computer: comp,
        total: total,
        average: average,
        grade: grade
    };

    students.push(student);


    saveData();

    displayStudents();

    message.textContent = "Student result added successfully!";

    resultForm.reset();

});


searchInput.addEventListener("input", function() {

    filterStudents();

});


gradeFilter.addEventListener("change", function() {

    filterStudents();

});

function filterStudents() {

    const searchValue = searchInput.value.toLowerCase();
    const selectedGrade = gradeFilter.value;

    const filteredStudents = students.filter(function(student) {

        const matchName = student.name.toLowerCase().includes(searchValue);

        const matchId = student.id.toLowerCase().includes(searchValue);

        const matchGrade =
            selectedGrade === "All" ||
            student.grade === selectedGrade;

        return (matchName || matchId) && matchGrade;

    });

    displayStudents(filteredStudents);

}


// Function to Delete Student
function deleteStudent(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {

        students = students.filter(function(student) {
            return student.id !== id;
        });

        saveData();

        filterStudents();

        message.textContent = "Student deleted successfully!";
    }

}



function calculateClassAverage() {

    if (students.length === 0) {

        summary.innerHTML = "No student records available.";
        return;

    }

    const totalAverage = students.reduce(function(sum, student) {

        return sum + student.average;

    }, 0);

    const classAverage = totalAverage / students.length;

    summary.innerHTML = `
        <h3>Class Summary</h3>
        <p>Total Students: ${students.length}</p>
        <p>Class Average: ${classAverage.toFixed(2)}</p>
    `;

}
displayStudents();