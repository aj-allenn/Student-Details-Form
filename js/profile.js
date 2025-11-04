const studentDetails = [
    { id: "name", name: "name", placeholder: "name", type: "text" },
    { id: "age", name: "age", placeholder: "name", type: "number" },
    { id: "email", name: "email", placeholder: "name", type: "type" },
    { id: "dob", name: "dob", placeholder: "name", type: "type" },
    { id: "address", name: "address", placeholder: "name", type: "type" },
    { id: "submit", name: "submit", placeholder: "submit", type: "submit" }

];





function clssInput() {

    const form = document.getElementById("form");

    let str = '';

    studentDetails.forEach(field => {

        if (field.type === 'submit') {
            str += `<button class="submtBtn">submit</button>`
        }
        else {
            ` <div>
             <label id="${id}">${field.name}</label>
             <input type=${field.type} name=${field.name} placeholder=${field.placeholder} id=${field.id} required>
            </div>`
        }

        form.innerHTML=str;
    }
)};


window.location.href="display.html"
clssInput()
