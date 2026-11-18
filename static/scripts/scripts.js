const nextYear = new Date().getFullYear() + 1;

const timeAlv = new Date(`Jan 1, ${nextYear} 00:00:00`).getTime();

document.getElementById("year-text").textContent = nextYear.toString();
document.getElementById("year-text2").textContent = nextYear.toString();

const interval = setInterval(() => {
    const actualData = new Date().getTime();
    const timeSub = timeAlv - actualData;

    if (timeSub <= 0) {
        document.getElementById("new-year-text").style.display = "block";
        document.getElementById("new-year-text").style.animation = "slide-bottom .9s ease forwards";
        return;
    }

    document.getElementById("day").textContent = Math.floor(timeSub / (1000 * 60 * 60 * 24));
    document.getElementById("hour").textContent = Math.floor((timeSub % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    document.getElementById("minute").textContent = Math.floor((timeSub % (1000 * 60 * 60)) / (1000 * 60));
    document.getElementById("second").textContent = Math.floor((timeSub % (1000 * 60)) / 1000);

}, 1000);