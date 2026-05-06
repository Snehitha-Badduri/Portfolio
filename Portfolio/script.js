const toggle = document.getElementById("theme-toggle");

// Load saved theme
if(localStorage.getItem("theme") === "dark"){
document.body.classList.add("dark");
toggle.innerHTML = "☀️";
}else{
toggle.innerHTML = "🌙";
}

// Toggle theme
toggle.onclick = function(){

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){
localStorage.setItem("theme","dark");
toggle.innerHTML = "☀️";
}else{
localStorage.setItem("theme","light");
toggle.innerHTML = "🌙";
}
};