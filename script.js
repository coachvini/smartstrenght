// 1. Seleciona o formulário pelo ID
const formConsultoria = document.getElementById("form-consultoria");

// 2. Adiciona o ouvinte de evento para quando o formulário for enviado
formConsultoria.addEventListener("submit", function (evento) {
  // Previne o comportamento padrão do navegador de recarregar a página
  evento.preventDefault();

  // 3. Captura os valores digitados nos campos
  const nomeAluno = document.getElementById("nome").value;
  const whatsappAluno = document.getElementById("whatsapp").value;
  const esporteAluno = document.getElementById("esporte").value;
  const objetivoAluno = document.getElementById("objetivo").value;

  // 4. Monta a mensagem personalizada do Smart Strength
  const mensagemVini = `Olá, Coach Vini, meu nome é ${nomeAluno}, pratico ${esporteAluno}, meu objetivo principal é ${objetivoAluno}. Gostaria de saber mais informações sobre a consultoria Smart Strength. (Meu contato: ${whatsappAluno})`;

  // 5. Número do seu WhatsApp (Juiz de Fora - MG)
  const numeroWhatsApp = "5532988347967";

  // 6. Abre o WhatsApp em uma nova aba com a mensagem codificada
  const linkWhatsApp = `https://api.whatsapp.com/send?phone=${numeroWhatsApp}&text=${encodeURIComponent(mensagemVini)}`;

  window.open(linkWhatsApp, "_blank");
});

// Carrossel de depoimentos em loop infinito: passa sozinho a cada
// 5 segundos, pausa quando a pessoa passa o mouse ou toca nele, e pode
// ser controlado pelas setas, pelas bolinhas ou arrastando no celular.
// O giro nunca para no último card: os cards são clonados no final do
// trilho, então do último ele avança para a cópia do primeiro e, quando
// a rolagem termina, volta para o primeiro de verdade sem animação.
(function () {
  var trilho = document.getElementById("trilho-depoimentos");
  var bolinhas = document.getElementById("bolinhas-carrossel");
  if (!trilho || !bolinhas) return;
  var originais = Array.from(trilho.querySelectorAll(".card-depoimento"));
  var total = originais.length;
  originais.forEach(function (card) {
    var clone = card.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    trilho.appendChild(clone);
  });
  var cards = trilho.querySelectorAll(".card-depoimento");
  var indiceAtual = 0;
  var timer = null;
  var pausado = false;
  var resetando = false;
  var voltas = 0;
  var limiteVoltas = 5;
  originais.forEach(function (_, i) {
    var botao = document.createElement("button");
    botao.type = "button";
    botao.setAttribute("aria-label", "Ir para o depoimento " + (i + 1));
    botao.addEventListener("click", function () { voltas = 0; irPara(i); agendar(); });
    bolinhas.appendChild(botao);
  });
  function atualizarBolinhas() {
    var botoes = bolinhas.querySelectorAll("button");
    botoes.forEach(function (botao, i) { botao.classList.toggle("ativa", i === indiceAtual); });
  }
  function rolarPara(card, suave) {
    // O CSS do trilho tem scroll-behavior smooth, então behavior "auto"
    // sozinho não desliga a animação. Desliga direto no estilo na hora
    // do salto de volta, senão o salto vira uma rolagem para trás.
    trilho.style.scrollBehavior = suave ? "smooth" : "auto";
    var esquerda = card.offsetLeft - (trilho.clientWidth - card.offsetWidth) / 2;
    trilho.scrollTo({ left: esquerda, behavior: suave ? "smooth" : "auto" });
  }
  function saltoParaPrimeiro(alvo) {
    resetando = true;
    rolarPara(cards[alvo], false);
    indiceAtual = alvo;
    atualizarBolinhas();
    setTimeout(function () { resetando = false; }, 100);
  }
  function irPara(i) {
    if (i >= total) {
      var alvo = i % total;
      voltas++;
      indiceAtual = alvo;
      rolarPara(cards[i], true);
      atualizarBolinhas();
      // Espera a rolagem para a cópia terminar e só então salta de
      // volta para o card de verdade, sem animação.
      var feito = false;
      var voltar = function () { if (!feito) { feito = true; saltoParaPrimeiro(alvo); } };
      trilho.addEventListener("scrollend", voltar, { once: true });
      setTimeout(voltar, 900);
      return;
    }
    indiceAtual = (i + total) % total;
    rolarPara(cards[indiceAtual], true);
    atualizarBolinhas();
  }
  function avancar() { irPara(indiceAtual + 1); agendar(); }
  function agendar() {
    clearTimeout(timer);
    if (pausado || voltas >= limiteVoltas) return;
    timer = setTimeout(avancar, 5000);
  }
  document.getElementById("seta-anterior").addEventListener("click", function () { voltas = 0; irPara(indiceAtual - 1); agendar(); });
  document.getElementById("seta-proximo").addEventListener("click", function () { voltas = 0; avancar(); });
  trilho.addEventListener("scroll", function () {
    if (resetando) return;
    var centro = trilho.scrollLeft + trilho.clientWidth / 2;
    var maisProximo = 0, menorDistancia = Infinity;
    cards.forEach(function (card, i) {
      var distancia = Math.abs(card.offsetLeft + card.offsetWidth / 2 - centro);
      if (distancia < menorDistancia) { menorDistancia = distancia; maisProximo = i; }
    });
    indiceAtual = maisProximo % total; atualizarBolinhas();
  }, { passive: true });
  var carrossel = document.getElementById("carrossel-depoimentos");
  carrossel.addEventListener("mouseenter", function () { pausado = true; clearTimeout(timer); });
  carrossel.addEventListener("mouseleave", function () { pausado = false; agendar(); });
  carrossel.addEventListener("touchstart", function () { pausado = true; clearTimeout(timer); }, { passive: true });
  carrossel.addEventListener("touchend", function () { pausado = false; agendar(); });
  atualizarBolinhas();
  agendar();
})();
