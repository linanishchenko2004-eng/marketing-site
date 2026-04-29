/* 🌗 ПЕРЕМИКАННЯ + ЗБЕРЕЖЕННЯ ТЕМИ */

function setTheme(isDark){
if(isDark){
document.body.classList.add("dark");
localStorage.setItem("theme", "dark");
} else {
document.body.classList.remove("dark");
localStorage.setItem("theme", "light");
}
}

function changeTheme(){
let isDark = document.body.classList.contains("dark");
setTheme(!isDark);
}

/* 🚀 АВТОЗАПУСК ПРИ ЗАВАНТАЖЕННІ */
document.addEventListener("DOMContentLoaded", () => {
let savedTheme = localStorage.getItem("theme");

if(savedTheme === "dark"){
document.body.classList.add("dark");
}
});


/* 📥 ЕКСПОРТ CSV */
function downloadCSV(){

let data = JSON.parse(localStorage.getItem("surveys")) || [];

if(data.length === 0){
alert("Немає даних для експорту");
return;
}

let csv = "Ім'я,Email,Оцінка,Час\n";

data.forEach(item => {
csv += `${item.name},${item.email},${item.rating},${item.time}\n`;
});

let blob = new Blob([csv], { type: "text/csv" });
let url = URL.createObjectURL(blob);

let a = document.createElement("a");
a.href = url;
a.download = "survey.csv";

document.body.appendChild(a);
a.click();
a.remove();

URL.revokeObjectURL(url);
}