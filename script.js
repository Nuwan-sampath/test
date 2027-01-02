function init(){
    alert("Welcome to Practice !");
    console.log("Welcome to practice bro !");

    let a = confirm("Are you Gay ?");
    if(a==true){
        alert("😂 ok bro !")
    }
    document.getElementById("body").style.backgroundColor = "#333";
    
}

const user = "Nadeesha"; 
const count = 4; 
const msg = 'Hi, ${user}! (${count} tasks)';

function begin(){
    
    let name = prompt("Enter you name :");
     let $h1 = document.getElementById("header");
    $h1.innerHTML = '${name}';
    document.getElementById("para").textContent = "dan ubata athal da ?";
    document.getElementById("para").style.color = "white";
    document.getElementById("para").style.fontFamily = "Arial"; 
    document.getElementById("para").style.fontSize = "2rem";
    $h1.style.color = "#f1f1f1";
   
}




function print(){
    //document.write("kamal");
    window.print();
}

