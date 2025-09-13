var popupovelay=document.getElementById("po")
var popbox=document.querySelector(".popup-box")
var btn=document.getElementById("ab");
btn.addEventListener("click",function(){
    popupovelay.style.display="block"
    popbox.style.display="block"
})
var cancel=document.getElementById("can");
cancel.addEventListener("click",function(event){
    event.preventDefault()
     popupovelay.style.display="none"
    popbox.style.display="none"
})
var container=document.querySelector(".container")
var booktitle=document.getElementById("ib")
var bookauthor=document.getElementById("ia")
var des=document.getElementById("des")
var add=document.getElementById("add")
add.addEventListener("click",function(event){
    event.preventDefault()
   var div=document.createElement("div")
   div.setAttribute("class","book-container")
   div.innerHTML=`<h2>${booktitle.value}</h2>
            <h4>${bookauthor.value}</h4>
            <p>${des.value}</p>
            <button onclick="deletebook(event)">Delete</button>`
   container.append(div)
    popupovelay.style.display="none"
    popbox.style.display="none"
})
function deletebook(event)
{
       event.target.parentElement.remove()
}




