import "bootstrap/dist/css/bootstrap.css";
import "./style.css";

function init() {
  document.getElementById("button").addEventListener("click", (e) => {
    e.preventDefault();
    const ujDiv = document.getElementById("uzenet");
    const p = document.createElement("p");
    ujDiv.innerHTML = "";
    p.textContent = "Sikeres regisztráció";
    ujDiv.appendChild(p);
    ujDiv.classList.add("bg-success", "text-white");

    document.getElementById("nev").value = "";
    document.getElementById("imel").value = "";
    document.getElementById("jelszo").value = "";
    document.getElementById("urlap").appendChild(ujDiv);
  });
}

document.addEventListener("DOMContentLoaded", init);
