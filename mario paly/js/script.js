//crio uma variavel chamada mario que vai guardar a imagem do mario
const mario= document.querySelector('.mario')

//guardando a imagem em que uma variavel loop
const pipe = document.querySelector('.pipe')

//definicao da funcao: const jump = () => {...}
//usa uma funcao de seta para definir a funcao jump.
//isso significa que jump pode ser chamada mais tarde no codigo.
const jump = () => {
    /*
    adicionar uma classe: mario.classlist.add('jump');
    adiona a classe CSS 'jump' ao elemento mario
    isso é usado para aplicar estilos, como animacoes, que fazem com que o mario "salte" 
    */
   mario.classList.add('jump');
   /*
   temporizador: setTimeout(() => {...}, 500) 
   cria um temporizador que guarda 500 milisegundos (ou 0,5 segundos)
   */
  setTimeout(() =>{
    mario.classList.remove('jump');
  }, 500);
};

document.addEventListener('keydown', jump)

const loop = setInterval(()=>{
    const pipePosition = pipe.offsetLeft
    const marioPosition = +getComputedStyle(mario).bottom.replace('px', "")

    console.log(marioPosition)
    
    if( pipePosition <= 120 && marioPosition > 0 && marioPosition < 110){
        pipe.style.animation = 'none'
        pipe.style.left = `${pipePosition}px`

        mario.style.animation = 'nonne'
        mario.style.bottom = `${marioPosition}px`

        mario.src = './imagens/game-over.png'
        mario.style.width = '75px'
        mario.style.margininLeft = '50px'

        clearInterval(loop)
    }

}, 10)