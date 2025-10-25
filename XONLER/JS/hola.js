alert('hola')

function accion(){
   console.log('esta bien');
   let ancla = document.getElementsByClassName('nav1');
   for(let i = 0; i < ancla.length; i++){
      ancla[i].classList.toggle('borrar');
   }
}