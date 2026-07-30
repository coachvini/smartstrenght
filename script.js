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
