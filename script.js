const bulb = document.getElementById("bulb");
const btn = document.getElementById("btn");

let isOn = false;

btn.addEventListener("click", function(){

    if(isOn){
        bulb.src = "bulb-off.png";
        btn.textContent = "Turn ON";
        isOn = false;
    }
    else{
        bulb.src = "bulb-on.png";
        btn.textContent = "Turn OFF";
        isOn = true;
    }

});