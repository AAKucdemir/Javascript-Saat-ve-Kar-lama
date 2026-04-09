let userName = prompt("Lütfen adınızı giriniz:");
document.getElementById("myName").textContent = userName || "Ziyaretçi";
function showTime() {
  let now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  // Gün bilgisi
  let days = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
  let dayName = days[now.getDay()];

  // Tek haneleri 0 ile düzelt
  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  let time = `${hours}:${minutes}:${seconds} ${dayName}`;

  document.getElementById("myClock").textContent = time;

  setTimeout(showTime, 1000);
}
showTime();