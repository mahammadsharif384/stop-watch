let m=document.querySelector(".m");
let s=document.querySelector("#s");
let mi=document.querySelector("#mi");
let h=document.querySelector("#h");
let b=document.querySelector(".b");
let st=document.querySelector("#st");
let sp=document.querySelector("#sp");
let pu=document.querySelector("#pu");
let sec=0;
let min=0;
let hr=0;
let watch;
st.addEventListener("click",start);
function start(){
   clearInterval(watch);
    watch=setInterval(sc,1000);
  }
  function sc(){
   sec++;
   if(sec===60){
      sec=0;
     min++;
   }
   if(min===60){
      min=0;
      hr++;
   }
   s.innerText=sec;
   mi.innerText=min;
   h.innerText=hr;
  }
  sp.addEventListener("click",stop);
  function stop(){
   clearInterval(watch);
  }
  pu.addEventListener("click",resert);
  function resert(){
   clearInterval(watch);
   sec=0;
   min=0;
   hr=0;
   s.innerText=0;
   mi.innerText=0;
   h.innerText=0;

  }
 
   




