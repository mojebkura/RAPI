// Загрузка всех студентов
let id = null;
async function getStudents() {
    let res = await fetch('http://api/students/');
    let students = await res.json();
    
    let container = document.querySelector('.card-body');
    container.innerHTML = '';
    
    students.forEach(student => {
        container.innerHTML += `
            <div class="border-bottom mb-2 pb-2">
                <h5>${student.name} ${student.surname}</h5>
                <p>Группа: ${student.groups}<br>Email: ${student.email}</p>
                <button onclick="deleteStudent(${student.id})"class="btn btn-primary">Удалить студента</button> 
            </div>
        `;
    });
}

//Добавление студента

async function addStudents(params) {
    params.preventDefault();

const Data = new FormData();

Data.append('name', document.getElementById('name').value);
Data.append('surname', document.getElementById('surname').value);
Data.append('groups', document.getElementById('groups').value);
Data.append('email', document.getElementById('email').value);

await fetch('http://api/students/', {
    method: 'POST',
    body: Data
});

document.getElementById('studentForm').reset();
await getStudents();

}
document.getElementById('studentForm').onsubmit = addStudents;
getStudents();


async function deleteStudent(id){ 
    await fetch(`http://api/students/${id}`, {
        method: 'DELETE'    
    });
    await getStudents();
}
document.getElementById('studentForm').onsubmit = addStudents;
getStudents();

async function selectStudent(id,name,surname,groups,email){
    id = iDp;
    document.getElementById('name-edit').value = name
    document.getElementById('surname-edit').value = surname
    document.getElementById('groups-edit').value = groups
    document.getElementById('email-edit').value = email
    
}
async function updateStudent(){
    await fetch(`http:/api?students/${id}`)
}


//http://api/students/
