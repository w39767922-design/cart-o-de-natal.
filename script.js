for (let i = 0; i < 25; i++) {
    const luz = document.createElement("div");

    luz.classList.add("luz");

    luz.style.left = Math.random() * 100 + "vw";
    luz.style.animationDelay = Math.random() * 5 + "s";
    luz.style.animationDuration = (3 + Math.random() * 5) + "s";

    document.body.appendChild(luz);
}

console.log(document.querySelectorAll(".luz").length);
alert(document.querySelectorAll(".luz").length);
