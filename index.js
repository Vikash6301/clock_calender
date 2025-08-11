

const monthName = document.getElementById("month-name")

const dayName = document.getElementById("day-name")

const dayNum = document.getElementById("day-number")

const yearEl = document.getElementById("year")

const date = new Date();

const month = date.getMonth()

monthName.innerText = date.toLocaleString("en",{month:"long"})

dayName.innerText = date.toLocaleString("en",{ weekday:"long"})


dayNum.innerText = date.getDate()

yearEl.innerText = date.getFullYear()


const timeh = document.getElementById("time-hour")

const timem = document.getElementById("time-min")

const times = document.getElementById("time-sec")



setInterval(()=>{
    const d = new Date();
    timeh.innerHTML =( d.getHours()<10?"0":"") + d.getHours();

    timem.innerHTML= (d.getMinutes()<10?"0":"") + d.getMinutes();

    times.innerHTML = (d.getSeconds()<10?"0":"" )+ d.getSeconds();

    
},1000)








