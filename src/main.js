import "./styles/reset.css";
import "./styles/tokens.css";
import "./styles/typography.css";
import "./styles/global.css";
import "./styles/accessibility.css";
import "./styles/animations.css";

const app = document.querySelector("#app");

app.innerHTML = `
  <header class="site-header">
    <a class="brand" href="#inicio" aria-label="Pantanal Acessível — início">Pantanal Acessível</a>
    <nav aria-label="Navegação principal">
      <a href="#inicio">Início</a>
      <a href="#projeto">O projeto</a>
    </nav>
  </header>
  <main id="conteudo">
    <section class="hero" id="inicio" aria-labelledby="titulo">
      <p class="eyebrow">Aprender, explorar, preservar</p>
      <h1 id="titulo">Pantanal Acessível</h1>
      <p class="intro">Uma plataforma educativa para aproximar a sala de aula do universo infantil e promover a preservação do Pantanal.</p>
      <p class="status" role="status">Projeto em construção</p>
    </section>
    <section class="about" id="projeto" aria-labelledby="sobre-titulo">
      <h2 id="sobre-titulo">Um projeto em preparação</h2>
      <p>Esta base inicial será ampliada conforme os objetivos e conteúdos do projeto forem documentados.</p>
    </section>
  </main>
  <footer class="site-footer"><p>Pantanal Acessível · Fundação técnica</p></footer>
`;
