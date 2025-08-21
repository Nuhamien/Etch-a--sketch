const container=document.querySelector("#container");
const btn =document.querySelector("#btn");

for(let i=0 ; i < 16 * 16;i++){
 const box = document.createElement("div");
 box.classList.add("item");
 container.appendChild(box);
 box.addEventListener("mouseover", ()=>{
    box.style.background=getRandomColor();
   
 })
}

btn.addEventListener("click", ()=>{
let userRequest = prompt("please enter how many grids you want");
let gridNumber= parseInt(userRequest);
if(isNaN(gridNumber)){
   alert("please enter a number");
   return;
}
else if(gridNumber>100|| gridNumber<1){
   alert("please enter a number that is between 1 and 100");
   return;
}
container.innerHTML="";
for(let i=0 ; i < gridNumber * gridNumber;i++){
 const newBox = document.createElement("div");
    newBox.dataset.hoverCount=0;
    newBox.dataset.originalColor="";
let squareSize = 400 / gridNumber;

 newBox.classList.add("newItem");
 newBox.style.width=squareSize+ "px";
  newBox.style.height=squareSize+ "px";

 container.appendChild(newBox);
 newBox.addEventListener("mouseover", ()=>{
   
    
    let count=parseInt( newBox.dataset.hoverCount);
if(count===0){
   let color=getRandomColor();
   newBox.style.background=color;
   newBox.dataset.originalColor=color;

}
 else if(count<10){
   let darkenes=darkenColor(newBox.style.background);
   newBox.style.background=darkenes;
 }

 newBox.dataset.hoverCount=count+1;
   
 })
}
})

function getRandomColor(){
   let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b =Math.floor(Math.random() * 256);
    return `rgb(${r},${g}, ${b})`;
}

function darkenColor(colorString){
colorString=colorString.replace("rgb(","").replace(")","");
let colorNumber =colorString
                 .replace(/\s+/g,"")
                 .split(",")
                 .map(member=>parseInt(member));
let darkened=colorNumber.map(member=>Math.floor(member*0.9));
let darkenedColor=`rgb(${darkened.join(",")})`;
 return darkenedColor;
}



