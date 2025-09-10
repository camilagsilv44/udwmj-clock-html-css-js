const horas = document.getElementById('horas')
const minutos = document.getElementById ('minutos')
const segundos = document.getElementById ('segundos')

const relogio = setInterval(function time  (){
let dateToday = new date()

    let horas = dateToday.getHours()
    let minutos= dateToday.getHours()
    let segundos =dateToday.getHours()

 horas. textContent = horas;
 minutos.textContent = minutos;
 segundos.textContent= segundos;
})