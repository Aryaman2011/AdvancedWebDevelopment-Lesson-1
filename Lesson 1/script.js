function screen(){
    Width = window.innerWidth;
    document.getElementById("size").innerHTML = Width + "pixels";
}

window.onload = screen;
window.onresize = screen;