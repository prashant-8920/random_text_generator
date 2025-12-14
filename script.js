let main = document.querySelector('main');
let btn = document.querySelector('button');

let names = ["i am prashant", "study in ipu", "Aman is my friend", "lovenish is also my friend","i'm great","collage bhout bekar hai"];

btn.addEventListener('click', ()=>{

    let h1 = document.createElement('h1');

    let x = Math.random()*100;
    let y = Math.random()*100;
    let r = Math.random()*360;
    let scl = Math.random()*2;
    let a = Math.floor(Math.random()*names.length);
    
    h1.style.position = 'absolute'
    h1.style.left = x+'%';
    h1.style.top = y+'%';
    h1.style.scale = scl;
    h1.style.rotate = r+'deg';

    h1.style.color = 'white';
    h1.innerHTML = names[a];
    document.querySelector('main').prepend(h1);

    

})
