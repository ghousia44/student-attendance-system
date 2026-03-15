let students = JSON.parse(localStorage.getItem("students")) || [];

function saveData(){
localStorage.setItem("students", JSON.stringify(students));
}

function addStudent(){

let name=document.getElementById("studentName").value;

if(name===""){
alert("Enter student name");
return;
}

students.push({
name:name,
present:0,
total:0
});

saveData();
displayStudents();

document.getElementById("studentName").value="";
}

function markAttendance(index){

students[index].present++;
students[index].total++;

saveData();
displayStudents();

}

function deleteStudent(index){

students.splice(index,1);

saveData();
displayStudents();

}

function displayStudents(){

let table=document.getElementById("studentTable");

table.innerHTML="";

students.forEach((student,index)=>{

let percent = student.total==0 ? 0 :
((student.present/student.total)*100).toFixed(1);

let row=`
<tr>
<td>${student.name}</td>

<td>
<button onclick="markAttendance(${index})">Present</button>
</td>

<td>${student.total}</td>

<td>${percent}%</td>

<td>
<button onclick="deleteStudent(${index})">Delete</button>
</td>

</tr>
`;

table.innerHTML+=row;

});

updateChart();

}

function searchStudent(){

let input=document.getElementById("search").value.toLowerCase();

let rows=document.querySelectorAll("#studentTable tr");

rows.forEach(row=>{

let name=row.children[0].textContent.toLowerCase();

row.style.display=name.includes(input) ? "" : "none";

});

}

function downloadReport(){

let csv="Name,Present,Total,Percentage\n";

students.forEach(s=>{

let percent=s.total==0?0:(s.present/s.total*100).toFixed(1);

csv+=`${s.name},${s.present},${s.total},${percent}%\n`;

});

let blob=new Blob([csv]);

let a=document.createElement("a");

a.href=URL.createObjectURL(blob);

a.download="attendance_report.csv";

a.click();

}

function updateChart(){

let names=students.map(s=>s.name);

let percentages=students.map(s=>s.total==0?0:(s.present/s.total*100));

let ctx=document.getElementById("attendanceChart");

new Chart(ctx,{

type:"bar",

data:{

labels:names,

datasets:[{

label:"Attendance %",

data:percentages,

backgroundColor:"rgba(52,152,219,0.7)"

}]

}

});

}

displayStudents();