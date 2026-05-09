function filterEvents(){
let input=document.getElementById("search").value.toLowerCase();
let events=document.getElementsByClassName("event");
for(let i=0;i<events.length;i++){
let text=events[i].innerText.toLowerCase();
events[i].style.display=text.includes(input)?"block":"none";
}}

function validateForm(){
let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
if(name==""||email==""){
document.getElementById("result").innerText="املأ الحقول";
return false;
}
document.getElementById("result").innerText="تم الإرسال";
return false;
}