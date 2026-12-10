
function setResults(resultString) {
    var tempString = resultString;
    if (document.getElementById("radioLC").checked) {
        tempString = tempString.toLowerCase(); 
    } else if (document.getElementById("radioUC").checked) {
        tempString = tempString.toUpperCase();
}
document.getElementById("resultField").value = tempString;
}

function resetForm() {
    document.getElementById("resultField").value = "";
    var radios = document.getElementsByName("lowercase");
    for (var i = 0; i < radios.length; i++) {
        radios[i].checked = false;
    }
}