
const panel = document.getElementById("panel");
const openBtn = document.getElementById("openPanel");
const closeBtn = document.getElementById("closePanel"); 

openBtn.addEventListener("click", function () {
    panel.classList.add("active");
});

closeBtn.addEventListener("click", function () {
    panel.classList.remove("active");
});
