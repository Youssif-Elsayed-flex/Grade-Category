function checkGrade () {
  const grade = parseInt(document.getElementById("grade").value);
  let message;
  if (isNaN(grade) || grade < 0 || grade > 100) {
    message = "Please enter a valid grade between and 100. ";
  } else if (grade >= 90) {
    message = "Excellent! ";
  } else if (grade >= 80) {
    massage = "Very Good ! ";
  } else if (grade >= 70) {
    message = "Good";
  } else if (grade >= 60) {
    massage = "Great";
  } else {
    massage = "Fail";
    document.getElementById("result").innerText = massage;
  }
}
