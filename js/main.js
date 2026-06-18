let vidaHeroe=10;
let vidaVillano=10;
let turnoHeroe=true;

function registrarJugadores(){
    heroe=document.getElementById("heroe").value;
    villano=document.getElementById("villano").value;
    if(heroe=="" || villano==""){
        alert("Por favor, ingrese los nombres de ambos jugadores para iniciar el juego.");
        return;
    }
    document.getElementById("nombreHeroe").value=heroe;
    document.getElementById("nombreVillano").value=villano;
    document.getElementById("puntosVidaHeroe").value=vidaHeroe;
    document.getElementById("puntosVidaVillano").value=vidaVillano;
    document.getElementById("lanzarDado").disabled=false;
}
document.getElementById("registrar").addEventListener("click", registrarJugadores);

function lanzarDado(){
    
    if (vidaHeroe<=0 || vidaVillano<=0) {
        alert("El juego ha terminado. Por favor, reinicie la página para jugar de nuevo."); 
        return;
    }else{
    let resultado=Math.floor(Math.random()*6)+1;
    document.getElementById("dado").innerHTML="<img src='img/"+resultado+".png' alt='resultado'>";
    if (turnoHeroe) {
        vidaVillano-=resultado;
        document.getElementById("turnos").innerHTML += "<p>Fue el turno del Héroe " + heroe + " y obtuvo un " + resultado + ".</p>";
        document.getElementById("puntosVidaVillano").value=vidaVillano;
        turnoHeroe=false;
        if (vidaVillano<=0) {
            document.getElementById("turnos").innerHTML += "<p>¡El Héroe " + heroe + " ha ganado la batalla!</p>";
            document.getElementById("imagenGanador").innerHTML += "<figure><img src='img/animacionHeroe.gif' alt='victoria'><figcaption>¡Victoria!</figcaption></figure>";
        }
    } else {
        vidaHeroe-=resultado;
        document.getElementById("turnos").innerHTML += "<p>Fue el turno del Villano " + villano + " y obtuvo un " + resultado + ".</p>";
        document.getElementById("puntosVidaHeroe").value=vidaHeroe;
        turnoHeroe=true;
        if (vidaHeroe<=0) {
            document.getElementById("turnos").innerHTML += "<p>¡El Villano " + villano + " ha ganado la batalla!</p>";
            document.getElementById("imagenGanador").innerHTML += "<figure><img src='img/animacionVillano.gif' alt='victoria'><figcaption>¡Victoria!</figcaption></figure>";
        }
    }
    }


}

document.getElementById("lanzarDado").addEventListener("click", lanzarDado);

