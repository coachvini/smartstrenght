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

// Carrossel de depoimentos: passa sozinho a cada 5 segundos, pausa quando
// a pessoa passa o mouse ou toca nele, e pode ser controlado pelas setas,
// pelas bolinhas ou arrastando para o lado no celular.
(function () {
  var trilho = document.getElementById("trilho-depoimentos");
  var bolinhas = document.getElementById("bolinhas-carrossel");
  if (!trilho || !bolinhas) return;
  var originais = Array.from(trilho.querySelectorAll(".card-depoimento"));
  var totalOriginais = originais.length;
  // Clona os cards no final do trilho para o giro ser contínuo: quando
  // chega no último, ele avança para a cópia do primeiro e depois volta
  // para o primeiro de verdade sem animação, sem o usuário perceber.
  originais.forEach(function (card) {
    var clone = card.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    trilho.appendChild(clone);
  });
  var cards = trilho.querySelectorAll(".card-depoimento");
  var indiceAtual = 0;
  var timer = null;
  var resetando = false;
  originais.forEach(function (_, i) {
    var botao = document.createElement("button");
    botao.type = "button";
    botao.setAttribute("aria-label", "Ir para o depoimento " + (i + 1));
    botao.addEventListener("click", function () { irPara(i); reiniciar(); });
    bolinhas.appendChild(botao);
  });
  function atualizarBolinhas() {
    var botoes = bolinhas.querySelectorAll("button");
    botoes.forEach(function (botao, i) { botao.classList.toggle("ativa", i === indiceAtual % totalOriginais); });
  }
  function rolarPara(card, suave) {
    var esquerda = card.offsetLeft - (trilho.clientWidth - card.offsetWidth) / 2;
    trilho.scrollTo({ left: esquerda, behavior: suave ? "smooth" : "auto" });
  }
  function irPara(i) {
    if (i >= totalOriginais) {
      // Vai para a cópia do primeiro card, avançando para frente, e
      // depois volta para o primeiro de verdade sem animação.
      var alvo = i % totalOriginais;
      indiceAtual = alvo;
      rolarPara(cards[i], true);
      atualizarBolinhas();
      resetando = true;
      setTimeout(function () {
        rolarPara(cards[alvo], false);
        resetando = false;
      }, 700);
      return;
    }
    indiceAtual = (i + totalOriginais) % totalOriginais;
    rolarPara(cards[indiceAtual], true);
    atualizarBolinhas();
  }
  function avancar() { irPara(indiceAtual + 1); }
  function reiniciar() { clearInterval(timer); timer = setInterval(avancar, 5000); }
  document.getElementById("seta-anterior").addEventListener("click", function () { irPara(indiceAtual - 1); reiniciar(); });
  document.getElementById("seta-proximo").addEventListener("click", function () { avancar(); reiniciar(); });
  trilho.addEventListener("scroll", function () {
    var centro = trilho.scrollLeft + trilho.clientWidth / 2;
    var maisProximo = 0, menorDistancia = Infinity;
    cards.forEach(function (card, i) {
      var distancia = Math.abs(card.offsetLeft + card.offsetWidth / 2 - centro);
      if (distancia < menorDistancia) { menorDistancia = distancia; maisProximo = i; }
    });
    indiceAtual = maisProximo % totalOriginais; atualizarBolinhas();
  }, { passive: true });
  var carrossel = document.getElementById("carrossel-depoimentos");
  carrossel.addEventListener("mouseenter", function () { clearInterval(timer); });
  carrossel.addEventListener("mouseleave", reiniciar);
  carrossel.addEventListener("touchstart", function () { clearInterval(timer); }, { passive: true });
  carrossel.addEventListener("touchend", reiniciar);
  atualizarBolinhas();
  reiniciar();
})();
