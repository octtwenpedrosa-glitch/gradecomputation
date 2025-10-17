function calculateGrade() {
    const attendance = parseInt(document.getElementById("attendance").value);
    const quiz = parseInt(document.getElementById("quiz").value);
    const lecture = parseInt(document.getElementById("lecture").value);

    if (isNaN(attendance) || isNaN(quiz) || isNaN(lecture) ||
        attendance < 0 || attendance > 100 ||
        quiz < 0 || quiz > 100 ||
        lecture < 0 || lecture > 100) {
        document.getElementById("result").innerText = "Invalid input: Scores must be between 0 and 100.";
        return;
    }

    const weightedAverage = (0.2 * attendance) + (0.3 * quiz) + (0.5 * lecture);

    let gradeResult;
    if (weightedAverage >= 75.5) {
        gradeResult = "Passed";
    } else {
        gradeResult = "Failed";
    }

    document.getElementById("result").innerText = weightedAverage.toFixed(1) + " " + gradeResult;
}