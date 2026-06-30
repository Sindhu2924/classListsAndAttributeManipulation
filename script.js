function addBox(){
    b = document.querySelector("body");
    newdiv =  document.createElement("div");
    b.appendChild(newdiv);
}
function removebox(){
    b = document.querySelector("body");
    itemdiv = document.querySelector("div");
    b.removeChild(itemdiv);
}

txt = document.getElementsByTagName("h1")[1];
function addstyle(){
    txt.classList.add("highlight");
 }
function removestyle(){
    txt.classList.remove("highlight");
}
function toggle(){
    txt.classList.toggle("highlight");
}
function addstyle(){
    txt.classList.add("highlight");
}
function containstyle(){
    if(txt.classList.contains("highlight")){
        alert("applied")
    }else{
        alert("Not applied")
    }
}
let link = document.querySelector("a");
function set(){
    let url = link.setAttribute("href","https://www.instagram.com");
    link.innerText="Click to visit instagram";
}
function get(){
    let url = link.getAttribute("href");
    alert(url);
}
function remove(){
    let url = link.removeAttribute("href");
    alert("Attribute is removed")
}

let bg = document.getElementById("changebg");
function changebg(){
    let b= document.querySelector("body");
    b.classList.toggle("changebg");
}