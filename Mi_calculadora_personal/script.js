var display = document.getElementById("display");

function appendValue(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function deleteLast(){
    display.value = display.value.slice(0,-1);
}

function calculate(){

    try{

        var expression = display.value;

        // convertir xʸ (**) para compatibilidad
        expression = expression.replace(/\^/g,"**");

        display.value = eval(expression);

    }
    catch(error){
        display.value = "Error";
    }

}

function squareRoot(){
    if(display.value !== ""){
        display.value = Math.sqrt(eval(display.value));
    }
}

function square(){
    if(display.value !== ""){
        display.value = Math.pow(eval(display.value),2);
    }
}

function sin(){
    if(display.value !== ""){
        display.value = Math.sin(eval(display.value)*Math.PI/180);
    }
}

function cos(){
    if(display.value !== ""){
        display.value = Math.cos(eval(display.value)*Math.PI/180);
    }
}

function tan(){
    if(display.value !== ""){
        display.value = Math.tan(eval(display.value)*Math.PI/180);
    }
}

function log10(){
    if(display.value !== ""){
        display.value = Math.log10(eval(display.value));
    }
}

function factorial(){

    var n = parseInt(eval(display.value));

    if(n < 0){
        display.value = "Error";
        return;
    }

    var resultado = 1;

    for(var i=1;i<=n;i++){
        resultado *= i;
    }

    display.value = resultado;

}

document.addEventListener("keydown",function(event){

    var key = event.key;

    if("0123456789+-*/.%()".indexOf(key)!==-1){
        appendValue(key);
    }

    if(key==="Enter"){
        calculate();
    }

    if(key==="Backspace"){
        deleteLast();
    }

    if(key==="Escape"){
        clearDisplay();
    }
});