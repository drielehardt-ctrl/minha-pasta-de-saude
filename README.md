# 📁 Minha Pasta de Saúde

Projeto do **1º Hackathon Tech Girls**, tema **Saúde Pública**.

🔗 **Acesse o app:** [https://drielehardt1797423182239.0890105.meusitehostgator.com.br]

## O problema

Quando uma pessoa muda de cidade, o histórico de saúde dela não vai junto. Cada posto de saúde guarda o seu próprio prontuário, muitas vezes em papel. A RNDS (Rede Nacional de Dados em Saúde) existe para integrar essas informações, mas ainda não funciona da mesma forma em todos os municípios.

Essa ideia nasceu da minha experiência como usuária do SUS: morei em várias cidades e, a cada mudança, precisei buscar meu prontuário de papel no posto. Hoje tenho vários prontuários e nenhum lugar onde ver tudo junto.

## A solução

Um aplicativo em que o próprio cidadão guarda o seu histórico de saúde no celular:

- 📋 **Ficha de saúde:** alergias, remédios, doenças, cirurgias, vacinas e exames, com onde e por quem cada atendimento foi feito
- 💊 **Onde pega cada remédio:** posto de saúde, Farmácia Popular ou compra própria
- 📷 **Leitura pela câmera:** fotografa uma receita ou exame e o app sugere o que preencher
- 🗂️ **Documentos:** fotos e PDFs de prontuários, receitas, exames e vacinas, com aviso de receita vencendo
- 🏙️ **Prontuários de várias cidades** organizados numa linha do tempo
- 📱 **QR Code para o médico:** a pessoa escolhe o que mostrar e por quanto tempo
- ✉️ **Carta pronta** para pedir a cópia do prontuário ao mudar de cidade (LGPD)
- 🖨️ **Ficha impressa** e exportação no padrão **HL7 FHIR**, o mesmo da RNDS
- 👵 **Visual para todas as idades:** letras grandes, bom contraste e botões grandes

## Por que importa

Quem tem doença crônica ou usa remédio controlado não precisa recomeçar do zero ao mudar de cidade: o novo médico vê o histórico e os exames já feitos. Em cidades pequenas, sem especialistas, isso pode evitar viagens só para refazer exames.

## Privacidade

O app **não usa banco de dados**. Dados de saúde são dados sensíveis pela LGPD, então tudo fica guardado **apenas no aparelho da pessoa**. A leitura das fotos também acontece no próprio aparelho. Nada é enviado para servidor.

## Tecnologias

- HTML, CSS e JavaScript puro
- localStorage e IndexedDB (armazenamento no navegador)
- [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) e [lz-string](https://github.com/pieroxy/lz-string) para o QR Code
- [Tesseract.js](https://github.com/naptha/tesseract.js) para ler o texto das fotos
- Padrão HL7 FHIR R4
- Hospedagem na HostGator

## Uso de inteligência artificial

Usei inteligência artificial (Claude, da Anthropic) como assistente para me orientar, gerar e corrigir o código, testar e revisar os textos. A ideia, o problema e as decisões do projeto foram meus, a partir da minha experiência como usuária do SUS.

## Como testar

1. Abra o app e toque em **"Ver com paciente fictícia"** para explorar com dados de exemplo
2. Para usar com seus dados, vá em **Minha ficha** e preencha
3. Os dados ficam só no seu navegador. Para apagar, use **"Apagar meus dados deste aparelho"**

> Todos os nomes, unidades e registros de exemplo são fictícios.

## Próximos passos

- Parceria com uma secretaria de saúde para integrar com a RNDS, com login gov.br
- Aviso de vacinas atrasadas, com base no calendário oficial
- Cópia de segurança na nuvem
- Receber o prontuário do posto direto no app
