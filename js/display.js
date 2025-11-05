const studentDetails=[{id:"name",name:"name",placeholder:"name",type:"text"},
                      {id:"age",name:"age",placeholder:"age",type:"number"},
                      {id:"address",name:"address",placeholder:"address",type:"text"},
                      {id:"email",name:"email",placeholder:"email",type:"text"},
                      {id:"submit",name:"submit",placeholder:"submit",type:"submit"}
                  ];


           function setInput(){
            let str=``;
            studentDetails.forEach(field=>{
                if(field.type==='submit'){
                    str+=`<div>
                             <button id="${field.id}" type="submit">${field.placeholder}</button>
                          </div>`
                }
                else{
                    str+=`<div>
                          <label for="${field.id}">${field.name}</label>
                          <input id=${field.id} name=${field.name} placeholder=${field.placeholder} type=${field.type} required></input>
                          </div>`
                }
            })

            document.getElementById("stdform").innerHTML=str;

            const form =document.getElementById("stdform");

            form.addEventListener("submit",(e)=>{
                e.preventDefault();

            

            const student={};
            studentDetails.forEach(field=>{
               if(field.type!=="submit"){
                student[field.id]=document.getElementById(field.id).value;
               }
            });
            const existing=JSON.parse(localStorage.getItem("students")) || [];
            existing.push(student);
            localStorage.setItem("students",JSON.stringify(existing));
            window.location.href="/html/index.html";
            });    
        }
         
           
           setInput()