
const time = document.getElementById("time")
const day = document.getElementById("day")
const get_date = document.getElementById("getdate")
function showTime() {
  const now = new Date();
  const hours = now.getHours().toString().padStart(2, '0');
  const minutes = now.getMinutes().toString().padStart(2, '0');
  const seconds = now.getSeconds().toString().padStart(2, '0');
  time.innerHTML = `${hours}:${minutes}:${seconds}`;
}

setInterval(showTime, 1);

const date = new Date("2022-12-06T00:00:00");
function getDate() {
  const day = date.getDate().toString().padStart(2, '0');;
  const month = date.getMonth().toString().padStart(2, '0');
  const year = date.getFullYear();
  get_date.innerHTML = `${day}/${month}/${year}`
}
getDate();
function showDay() {
  const now = new Date();
  const temp = now - date
  const days = Math.floor(temp / (1000 * 60 * 60 * 24));
  day.innerHTML = `${days} DAYS`
}
setInterval(showDay, 1000);

