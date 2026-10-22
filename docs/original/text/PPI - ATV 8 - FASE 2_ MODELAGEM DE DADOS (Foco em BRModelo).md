# Fonte: PPI - ATV 8 - FASE 2_ MODELAGEM DE DADOS (Foco em BRModelo).docx

> Caminho original no pacote: `PPI - AT 5 - VISITA TÉCNICO-CULTURAL CAVALHADA + TRANSPANTANEIRA - ENTREGA 1/PPI - ATV 8 - FASE 2_ MODELAGEM DE DADOS (Foco em BRModelo).docx`
> Conversão textual automática para facilitar leitura pelo Codex.

INSTITUTO FEDERAL DE MATO GROSSO

CURSO INTEGRADO AO ENSINO MÉDIO TÉCNICO EM INFORMÁTICA PARA INTERNET

EDUARDO GONÇALVES DE MORAES

ISABELA SOPHIA MARJOS DE OLIVEIRA

KAUAN FELIX FERREIRA

KEVILY LEITE DA COSTA

MARIA FERNNANDA DE MORAES SANTOS

SARAH NUNES BENEVIDES NOGUEIRA

PPI - ATV 8 - FASE 2: MODELAGEM DE DADOS

VÁRZEA GRANDE                                                                                                          2026

PPI - ATV 8 - FASE 2: MODELAGEM DE DADOS (Foco em BRModelo)

ENTREGA 2

Dicionário de Dados Preliminar (Tabela/Texto)

1. Dados importantes para armazenar:

Conteúdo Educativo e Multimídia: Arquivos de imagens dos mascotes e tirinhas, áudios com os sons dos animais e os PDFs das cartilhas pedagógicas para os professores.

Jogos e Quizzes: Banco de perguntas, opções de respostas, gabaritos e as artes dos jogos.

Interação e Desempenho: Pontuações nos jogos, conquistas/medalhas desbloqueadas e estatísticas gerais de acesso (como os botões de som e páginas mais visitadas).

Cadastro do discente: armazenamento do nome do aluno ou apelido (isso vai depender da dinâmica do professor(a), pois, isso terá serventia apenas para fazer rankings na sala e professor, caso precise saiba o nome do aluno.

Cadastro do docente (Opcional): Nome, e-mail e instituição do professor, apenas para liberar o download de materiais exclusivos.

2. Grupos de Armazenamento (Categorias):

Biblioteca de Mídia (Arquivos): Pastas que guardam as imagens, áudios e PDFs que o site carrega na tela.

Banco do Jogo (Tabelas de Sistema): Tabelas organizadas que conectam cada animal ao seu som, cada pergunta à sua resposta correta e registram a pontuação dos jogos.

Cadastro e Métricas (Dados Administrativos): Tabela para gerenciar o login dos professores e o volume de acessos ao site.

Representação na tabela:

| Nome da Entidade | Atributos | Tipo de Dado | Descrição |
| --- | --- | --- | --- |
| Aluno | id_aluno (PK)\t\t  nome_apelido | INT  VARCHAR | Identificador único do aluno.\t  Nome ou apelido armazenado para gerar rankings na sala de aula. |
| Infantil_I | Grupo_1  Estimulos_visuais_e_auditivos  Botões_interativos  Navegações_por_imagem | INT  VARCHAR   VARCHAR  VARCHAR | Identificador único do conteúdo da Área Infantil 1 (para crianças não alfabetizadas de 2 a 5 anos).  Arquivos de áudio dos animais e imagens.  O som ao clicar no botão.    Caminho das imagens usadas para a criança navegar pelo site sem precisar de textos. |
| Infantil_II | Grupo_2  Jogos_educativos  Quizzes | INT  VARCHAR  VARCHAR | Identificador único do conteúdo da Área Infantil 2 (para crianças alfabetizadas de 6 a 10 anos).  Link ou chave que conecta aos jogos educativos, como quebra-cabeças e estilo Roblox.  Conecta ao banco de perguntas e gabaritos. |
| Professor | Grupo_3  Orientações  Material_de_apoio | INT  TEXT  VARCHAR | Identificador único da área ou do cadastro do professor.  Texto contendo as orientações para o docente apresentar o Pantanal em sala de aula.   Caminho para os downloads de planos de aula e PDFs das cartilhas pedagógicas. |

Diagrama no BRModelo

Link: https://app.brmodeloweb.com/publicview/6ab9b3ccab16437217f9d1ab

Justificativa da Modelagem (Estudo de Caso):

A modelagem conceitual do projeto "Pantanal Acessível" foi estruturada no BRModelo para demonstrar como, a princípio, deve ficar o projeto Pantanal Acessível, que busca conscientizar o público infantil sobre a preservação e a importância do meio ambiente, em específico sobre o bioma pantaneiro, em um sistema lógico e eficiente. A segmentação das entidades foi dividida estrategicamente para atender aos diferentes perfis de usuários que a plataforma abrange. Para o público não alfabetizado (entidade Infantil_I), os atributos priorizam o tipo VARCHAR para gerenciar os caminhos dos estímulos visuais e auditivos da interface. Já a entidade Infantil_II foca no armazenamento de links e chaves para integrar os quizzes e jogos educativos. A entidade "Aluno" foi simplificada de forma intencional, armazenando apenas um identificador numérico (INT) e um nome/apelido, visando garantir a privacidade dos menores enquanto viabiliza a criação de rankings gamificados. O modelo também isola a gestão administrativa na entidade "Professor", utilizando campos de texto (TEXT e VARCHAR) para distribuir planos de aula e cartilhas pedagógicas. A aplicação rigorosa de Chaves Primárias (PK) em todas essas tabelas garante a integridade referencial, resultando em um banco de dados leve, escalável e pronto para as futuras expansões de acessibilidade. Apesar de estarem todas as ideias já aqui, o objetivo é fazer a base, totalmente focada no público infantil, e depois trabalhar melhor a área do docente.
