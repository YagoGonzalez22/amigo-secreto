let listaAmigos = [];

function agregarAmigo() {
    const input = document.getElementById('amigo');
    const amigo = input.value.trim();//elimina elementos vacios
    if(amigo == ''){
        alert('no se permiten campos vacios');
    }else{
        listaAmigos.push(amigo);
         ActualizarLista();
    }
    
  console.log(listaAmigos);
  limpiarCampo();
};
function ActualizarLista(){
    const lista = document.querySelector('#listaAmigos');
    lista.innerHTML = "";
    listaAmigos.forEach(amigo => { //basicamente es como un for
        const li = document.createElement("li");//crea un "hijo" de un ul por eso crea un li
        li.textContent = amigo;  //crea un li sobre el nombre <li>yago<li>
        lista.appendChild(li);//referencia al <ul>yago<ul>
    });
}
function sortearAmigo(){
    if(listaAmigos == 0){
        alert("sin amigos para sortear porfavor ingrese a los participantes");
        return;
    }else{
        const indiceAleatorio = Math.floor(Math.random()* listaAmigos.length); 
        const amigoSorteado = listaAmigos[indiceAleatorio];

        const resultado = document.querySelector('#resultado');
        resultado.innerHTML = `<li> ${amigoSorteado} es el amigo sorteado!!`;
    }
}

function limpiarCampo(){
    let nombreCaja = document.querySelector('#amigo');
    nombreCaja.value = '';
}