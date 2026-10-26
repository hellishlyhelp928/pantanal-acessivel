# Instruções para criar os símbolos do Pantanal Acessível no Gemini

## 1. Cole este briefing inicial

Crie uma família original de símbolos para uma plataforma educativa infantil chamada Pantanal Acessível. Direção: caderno de campo brasileiro, desenho naturalista simplificado, formas claras, orgânicas e amigáveis; sem aparência de SaaS, emoji, clipart ou efeito 3D. Não copiar personagens ou marcas existentes. Não criar mascote oficial. Fotografias reais continuarão como protagonistas; os símbolos devem orientar ações e representar temas, sem substituir fotos nem fingir identificação científica.

Paleta: verde profundo #183c36, verde de margem #28584a, azul #245a68, argila #a84d24, palha #f6edda e sol #e6ac3e. Use no máximo três cores por símbolo. Fundo transparente, sem texto, letras, números, marcas d’água, sombras externas ou gradientes. Formas reconhecíveis também em uma cor. Mesma espessura de traço, enquadramento e nível de detalhe em toda a família.

## 2. Gere primeiro uma prancha de aprovação

Mostre água, vegetação, fauna e observação lado a lado. O objetivo é aprovar linguagem e consistência antes de gerar os arquivos individuais. Fauna pode usar uma pegada estilizada genérica: não apresentar uma pegada inventada como registro zoológico. Água deve parecer margem/ondas; vegetação, folhas e haste; observação, binóculo. Não colocar olhos ou rostos em todos os objetos.

## 3. Gere um arquivo separado por símbolo

| Nome de arquivo | Desenho solicitado                           | Uso                   |
| --------------- | -------------------------------------------- | --------------------- |
| agua            | Ondas e margem, silhueta simples             | Tema Água             |
| vegetacao       | Ramo com folhas                              | Tema Vegetação        |
| fauna           | Pegada estilizada ou silhueta animal simples | Tema Fauna            |
| preservacao     | Mão acolhendo uma muda                       | Tema Preservação      |
| observar        | Binóculo visto de frente                     | Aprendizagem          |
| descobrir       | Lupa sobre folha                             | Exploração            |
| brincar         | Duas peças combináveis                       | Jogos                 |
| cuidar          | Duas mãos protegendo uma folha               | Aprendizagem          |
| pares           | Duas cartas com o mesmo desenho              | Encontre os pares     |
| detetive        | Lupa e pequeno caderno                       | Detetives do Pantanal |
| jornada         | Caminho com três paradas                     | Minha Jornada         |
| educadores      | Caderno aberto e lápis                       | Área Docente          |

Para cada imagem: centralizar o símbolo, deixar margem segura de 12%, evitar detalhes que desapareçam em 32 pixels. Gerar em PNG transparente de 1024×1024; solicitar SVG somente se a ferramenta realmente produzir vetores, sem incorporar bitmap dentro do SVG. Uma saída com fundo quadriculado desenhado não é transparência real.

## 4. Gere os seis selos como outra família relacionada

Formato de carimbo/coleção de caderno de campo, sem texto dentro da arte. Composição legível em 64 pixels. Manter a mesma moldura e variar o símbolo central:

1. Primeira descoberta: folha surgindo de uma página.
2. Explorador das águas: onda e gota.
3. Amigo da vegetação: ramo com folhas.
4. Observador da fauna: binóculo e pegada estilizada.
5. Cuidador do Pantanal: mãos e muda.
6. Detetive de temas: lupa sobre um caderno.

Entregar apenas o estado conquistado. O site produzirá o estado bloqueado e acrescentará título, confirmação e mensagens acessíveis em HTML; não gerar cadeados, rótulos ou animação dentro dos arquivos.

## 5. Não gerar estes controles como ilustrações

Setas, fechar, menu, imprimir, áudio, checagem e controles de acessibilidade continuam como SVGs funcionais simples no código. Precisam funcionar a 24px, com contraste e traço consistente. Fotografias não substituem esses controles.

## 6. Entrega e revisão

Enviar arquivos separados, mais uma prancha de referência, sem logotipo fictício. Guardar os prompts e registrar que a arte foi gerada por IA, ferramenta/data e termos aplicáveis. Antes de incorporar: conferir transparência, legibilidade em 32/64px, coerência, contraste e semelhanças indevidas; remover metadados desnecessários; otimizar SVG/PNG e criar alternativas textuais conforme o contexto. A aplicação deve continuar compreensível sem animação e com teclado/leitor de tela.

## Família recebida e incorporada

O projeto recebeu uma prancha de 11 símbolos em `Pictures.zip` e incorporou seus recortes em `src/assets/symbols/`. Os JPGs têm fundo branco opaco; o site usa derivados WebP com o branco conectado às bordas removido. Os nomes cobrem água, vegetação, fauna, observar, descobrir, pares, quebra-cabeça, cuidar, proteger e duas cenas de jornada. A prancha é suficiente para esta etapa visual; o prompt acima fica como referência para pedir refinamentos futuros (por exemplo transparência original e versão vetorial). Os símbolos não substituem fotos documentais nem ícones de controles funcionais.
