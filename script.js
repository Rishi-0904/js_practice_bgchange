//generating a random color
const randomColor=function(){
    const hex='0123456789ABCDEF';
    let color='#';
    for(let i=0;i<6;i++){
        color+=hex[Math.floor(Math.random()*16)];
    }
    return color;
};
let time;
let startchangingcolor=function(){
    if(!time)time=setInterval(changebgcolor,1000);
    function changebgcolor(){
    document.body.style.backgroundColor=randomColor();
    }
};
let stopchangingcolor=function(){
    clearInterval(time);
    time=null; //cleaner code more efficient
}
document.querySelector("#startBtn").addEventListener('click',startchangingcolor)
document.querySelector("#stopBtn").addEventListener('click',stopchangingcolor)
