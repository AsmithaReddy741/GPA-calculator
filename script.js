let subjects = [];

function addSubject(){

    let subject = document.getElementById("subject").value;
    let credits = parseFloat(document.getElementById("credits").value);
    let grade = parseFloat(document.getElementById("grade").value);

    if(subject=="" || isNaN(credits)){
        alert("Enter valid details");
        return;
    }

    subjects.push({
        subject,
        credits,
        grade
    });

    displaySubjects();

    document.getElementById("subject").value="";
    document.getElementById("credits").value="";
}

function displaySubjects(){

    let table = document.getElementById("subjectTable");

    table.innerHTML="";

    subjects.forEach(sub=>{

        table.innerHTML += `
        <tr>
            <td>${sub.subject}</td>
            <td>${sub.credits}</td>
            <td>${sub.grade}</td>
        </tr>
        `;

    });

}

function calculateGPA(){

    let totalCredits=0;
    let totalPoints=0;

    subjects.forEach(sub=>{

        totalCredits += sub.credits;
        totalPoints += sub.credits * sub.grade;

    });

    if(totalCredits==0){
        alert("Add subjects first");
        return;
    }

    let gpa = totalPoints/totalCredits;

    document.getElementById("gpaResult").innerHTML =
    "Semester GPA : "+gpa.toFixed(2);

}

function calculateCGPA(){

    let prevCredits = parseFloat(document.getElementById("prevCredits").value);
    let prevCGPA = parseFloat(document.getElementById("prevCGPA").value);

    if(isNaN(prevCredits) || isNaN(prevCGPA)){
        alert("Enter previous details");
        return;
    }

    let currentCredits=0;
    let currentPoints=0;

    subjects.forEach(sub=>{

        currentCredits += sub.credits;
        currentPoints += sub.credits*sub.grade;

    });

    let totalPoints = (prevCredits*prevCGPA)+currentPoints;

    let totalCredits = prevCredits+currentCredits;

    let cgpa = totalPoints/totalCredits;

    document.getElementById("cgpaResult").innerHTML =
    "Current CGPA : "+cgpa.toFixed(2);

}

function predictCGPA(){

    let prevCredits = parseFloat(document.getElementById("prevCredits").value);
    let prevCGPA = parseFloat(document.getElementById("prevCGPA").value);

    let currentCredits=0;
    let currentPoints=0;

    subjects.forEach(sub=>{

        currentCredits += sub.credits;
        currentPoints += sub.credits*sub.grade;

    });

    let futureCredits = parseFloat(document.getElementById("futureCredits").value);
    let futureGPA = parseFloat(document.getElementById("futureGPA").value);

    if(isNaN(futureCredits)||isNaN(futureGPA)){
        alert("Enter future semester details");
        return;
    }

    let futurePoints = futureCredits*futureGPA;

    let totalCredits =
        prevCredits + currentCredits + futureCredits;

    let totalPoints =
        (prevCredits*prevCGPA) +
        currentPoints +
        futurePoints;

    let predicted = totalPoints/totalCredits;

    document.getElementById("prediction").innerHTML =
    "Predicted CGPA : "+predicted.toFixed(2);

}