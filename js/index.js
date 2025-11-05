// Displaying container
const container = document.getElementById("stdContainer");

if (container) {
  const students = JSON.parse(localStorage.getItem("students")) || [];

  if (students.length === 0) {
    container.innerHTML = `<p>No students enrolled</p>`;
  } else {
 
    container.innerHTML = students.map((student, index) => `
      <div class="card" data-index="${index}">
        <h3>${student.name}</h3>
        <p>Age: ${student.age}</p>
        <p>Email: ${student.email}</p>
        <p>Address: ${student.address}</p>
      </div>
    `).join("");

   
    document.querySelectorAll(".card").forEach((card) => {
      card.addEventListener("click", () => {
        const index = card.getAttribute("data-index");
        const studentList = JSON.parse(localStorage.getItem("students")) || [];
        const selectedStudent = studentList[index];
        localStorage.setItem("selectedStudent", JSON.stringify(selectedStudent));

        window.location.href = "/html/profile.html";
      });
    });
  }
}
