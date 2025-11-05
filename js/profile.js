const student = JSON.parse(localStorage.getItem("selectedStudent"));
const container = document.getElementById("stdDetails");
if (student) {
    container.innerHTML = `
     <h3>${student.name}</h3
    <p>Age:${student.age}</p>
    <p>Email:${student.email}</p>
     <p>Address:${student.address}</p>
     <button onclick="goBack()>Go Back</button>`
}

else{
    container.innerHTML=`
    <p>No students enrolled</p>
    <button onclick="goBack()">Go Back</button>`
}

function goBack(){
    window.location.href="/html/index.html"
    
    
}