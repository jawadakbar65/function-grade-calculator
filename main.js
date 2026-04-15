
function calculateGrade() {
    
    
    let subject1 = parseFloat(prompt("Enter marks of Subject 1:"));
    let subject2 = parseFloat(prompt("Enter marks of Subject 2:"));
    let subject3 = parseFloat(prompt("Enter marks of Subject 3:"));
    
    
    let total = subject1 + subject2 + subject3;
    
    // Percentage
    let percentage = (total / 300) * 100;
    
    let grade;

    
    if (percentage >= 80) {
        grade = "A+";
    } 
    else if (percentage >= 70) {
        grade = "A";
    } 
    else if (percentage >= 60) {
        grade = "B";
    } 
    else if (percentage >= 50) {
        grade = "C";
    } 
    else {
        grade = "Fail";
    }

    
    console.log("Total Marks: " + total);
    console.log("Percentage: " + percentage.toFixed(2) + "%");
    console.log("Grade: " + grade);

    alert("Total: " + total +
          "\nPercentage: " + percentage.toFixed(2) + "%" +
          "\nGrade: " + grade);
}


calculateGrade();