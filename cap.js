document.getElementById("addcoin").onclick=function(){
    console.log("Hello")
    let newcoin = document.getElementById("name").value;
    let symbol = document.getElementById("symbol").value;
    let price = document.getElementById("price").value;
    let change = document.getElementById("change").value;
    document.getElementById("coin-body").innerHTML += `

    <tr>
      <td>${newcoin}</td>
      <td>${symbol}</td>
      <td>$${price}</td>
      <td class="green">${change}%</td>
    </tr>
    `;
    console.log("added")
}
document.getElementById("start-btn").onclick=function(){
    window.location.href="#coin-body";
}
let welcomeHead = document.getElementById("welcome-head");
window.addEventListener("load", function() {
    alert("Welcome to BitFlow!");
});

let startBtn = document.getElementById("start-btn");
startBtn.addEventListener("click", function() {
    welcomeHead.innerText = "🚀 Your Crypto Journey Has Started!";
});

let heroTitle = document.getElementById("hero-title");
startBtn.addEventListener("click", function() {
    heroTitle.style.color = "gold";
});