function addSkill(){

let name = document.getElementById("name").value;
let teach = document.getElementById("teach").value;
let learn = document.getElementById("learn").value;
let city = document.getElementById("city").value;

let user = {
name:name,
teach:teach,
learn:learn,
city:city
};

let users = JSON.parse(localStorage.getItem("skills")) || [];

users.push(user);

localStorage.setItem("skills", JSON.stringify(users));

alert("Skill Added!");

}

function displaySkills(){

let users = JSON.parse(localStorage.getItem("skills")) || [];

let html="";

users.forEach(function(u){

html += `
<div class="card">
<h3>${u.name}</h3>
<p>Teaches: ${u.teach}</p>
<p>Wants to Learn: ${u.learn}</p>
<p>City: ${u.city}</p>
</div>
`;

});

if(document.getElementById("skillList")){
document.getElementById("skillList").innerHTML = html;
}

}

displaySkills();