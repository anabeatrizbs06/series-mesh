//Lista de séries com nome e imagem local
const séries = [
    { nome: "Greys Anatomy", imagem: "img/greys-anatomy.jpg"},
    { nome: "Outer Banks", imagem: "img/outerbanks.jpg"},
    { nome: "Dexter", imagem: "img/dexter.jpg"},
    { nome: "Stranger Things", imagem: "img/stranger-things.jpg"},
    { nome: "Virgin River", imagem: "img/virgin-river.jpg"},
    { nome: "13 Reasons Why", imagem: "img/13-reasons-why.jpg"}
];

//Comece todos os votos zerados
const votos = new Array(séries.length).fill(0);

//Guarda local que está sendo exibido agora 
let indicel, indice2;

//Seleciona os elementos da página
const cartao1 = document.getElementById("cartao1");
const cartao2 = document.getElementById("cartao2");
const resultado = document.getElementById("resultado");
const barras = document.getElementById("barras");
const avisoProx = document.getElementById("proximo-aviso");

//Sorteia um novo par de séries diferentes
function sortear_Par(){
    do{
    indice1 = Math.floor(Math.random() * séries.lenght);
} while (indice2 === indice1);

//Atualiza cartão 1
cartao1.querySelector("img").src = séries[indice1].imagem;
cartao1.querySelector("p").textContent = séries[indice1].nome;

//Atualiza cartão 2
cartao2.querySelector("img").src = séries[indice2].imagem;
cartao2.querySelector("p").textContent = séries[indice2].nome;

//esconde o resultado da rodada anterior
resultado.style.display = "none";

//Habilita os cliques nos cartões 
cartao1.style.pointerEvents = "auto";
cartao2.style.pointerEvents = "auto";

//registra o voto e mostra o placar por 3 segundos]
function votar(indiceVencedor){
    votos[indiceVencedor]++; 
    }

    //Desabilita cliques enquanto o resultado aparece
    cartao1.style.pointerEvents = "none";
    cartao2.style.pointerEvents = "none";

    MostrarResultado();

    //Aguarda 3 segundos e sorteia o proximo par
    let segundos = 3;
    avisoProx.textContent = 'Próxima dupla em ${segundos}s...'

    const contagem = setInterval(() => {
        segundos--;
        if(segundos > 0){
            avisoProx.textContent = 'Proxima dupla em $(segundos)s...';
        }else{ 
            clearInterval(contagem);
            sortear_Par();

        }

        }, 1000);
    }

    //mostrar o placar com barras de progresso
    function MostrarResultado(){
        const totalVotos = votos.reduce((soma, v) => soma + v, 0)
        
        barras.innerHTML = ""; //Limpa as barras anteriores

        séries.forEach((rede, i) => {
            const percentual = totalVotos > 0 ? (votos[i] / totalVotos) * 100:0;

            const item = document.createElement("div");
            item.classList.add("barra-item");

            item.innerHTML = `
            <span class= "nomes>$(rede.nome)</span>
            <div class= "barra-fundo>
                <div class="barra-preenchida" style="width: ${percentual}% ></div>

            </div>
            <span class="votos">$(votos[i])</span>
            `;
            barras.appendChild(item);
    
        });
        resultado.style.display = "block";
    }
sortear_Par();//Inicia o jogo quando a página carregar