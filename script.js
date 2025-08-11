// code for clock

const h = document.getElementById("hour")
const m = document.getElementById("min")
const s = document.getElementById("sec")



setInterval(() => {
    let now = new Date();

    h.innerHTML = ( now.getHours()<10?"0":"") + now.getHours();
    m.innerHTML = ( now.getMinutes()<10?"0":"") + now.getMinutes();
    s.innerHTML = ( now.getSeconds()<10?"0":"") + now.getSeconds() ;
},1000)




// random color for time



function getRandomColor() {
    let val1 = Math.ceil(0 + Math.random() * 255);
    let val2 = Math.ceil(0 + Math.random() * 255);
    let val3 = Math.ceil(0 + Math.random() * 255);
    return `rgb(${val1}, ${val2}, ${val3})`
}

setInterval(() => {
    document.querySelector(".hour").style.color = getRandomColor();
}, 1000);

setInterval(() => {
    document.querySelector(".min").style.color = getRandomColor();
}, 1000);

setInterval(() => {
    document.querySelector(".sec").style.color = getRandomColor();
}, 1000);






// code for calender

const monthName = document.getElementById("month-name")
const dayName = document.getElementById("day-name")
const dateName = document.getElementById("date-name")
const yearName = document.getElementById("year-name")

const date = new Date();

const month = date.getMonth()

monthName.innerText = date.toLocaleString("en",{month:"long"})

dayName.innerText = date.toLocaleString("en",{weekday:"long"});


dateName.innerHTML = date.getDate();

yearName.innerHTML = date.getFullYear();