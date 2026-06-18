var add=document.querySelector(".add-button")
var popupoverlay=document.querySelector(".popup-overlay")
var popupbox=document.querySelector(".popup-box")

add.addEventListener("click",function(event){
    popupoverlay.style.display="block"
    popupbox.style.display="block"
    event.preventDefault()
})

var cancelpopup=document.getElementById("cancel-popup")

cancelpopup.addEventListener("click",function(){
    popupoverlay.style.display="none"
    popupbox.style.display="none"
    event.preventDefault()
})

var container=document.querySelector(".notes-container")
var titleinput=document.getElementById("title-input")
var subtitleinput=document.getElementById("subtitle-input")
var descriptioninput=document.getElementById("description-input")
var addpopup=document.getElementById("add-popup")

addpopup.addEventListener("click",function(event){
    event.preventDefault()
    var div=document.createElement("div")
    div.setAttribute("class","container-format")
    div.innerHTML= `<h2 style="margin-top: 10px !important; margin-bottom: 10px !important;">${titleinput.value}</h2> <h4 style="margin-top: 10px !important; margin-bottom: 10px !important;">${subtitleinput.value}</h4> <p style="margin-top: 10px !important; margin-bottom: 10px !important;">${descriptioninput.value}</p>
    <button onclick="this.parentElement.remove()">Delete</button>`
    container.appendChild(div)
    
    popupoverlay.style.display="none"
    popupbox.style.display="none"
    
    titleinput.value=""
    subtitleinput.value=""
    descriptioninput.value=""
})