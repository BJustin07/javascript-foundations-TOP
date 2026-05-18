const container = document.querySelector("#container");

const content = document.createElement("div");
content.classList.add("content");
content.textContent = "This is the glorious text-content!";

container.appendChild(content);

const p = document.createElement("p");
p.style.color = "red";
p.textContent = "Hey I'm Red!";
const h3 = document.createElement("h3");
h3.style.color = "blue";
h3.textContent = "I'm a blue h3!";

container.appendChild(p);
container.appendChild(h3);
const extraDiv = document.createElement("div");
const extraDivPContent = document.createElement("p");
const extraDivH1 = document.createElement("h1");
extraDivH1.textContent = "Hey im inside extra div H1!";
extraDiv.style.border = "2px solid black";
extraDiv.style.padding = "10px"
extraDivPContent.textContent = "Hey I'm ExtraContent!";
extraDiv.appendChild(extraDivPContent);
extraDiv.appendChild(extraDivH1);
document.body.appendChild(extraDiv);
function alertFunction() {
  alert("YAY! YOU DID IT!");
}
const btn = document.querySelector("#btnClickMe");
btn.addEventListener("click", (e) =>{
    console.log(e)
    console.log(":ellow mga puwet")
})

