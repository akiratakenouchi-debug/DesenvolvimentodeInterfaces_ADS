# Projeto Final: Portfólio

**Estudante:** Akira Prenholato Takenouchi  
**Disciplina:** [Nome da disciplina]

## Proposta
Site de página única que apresenta quem sou, minhas habilidades em Python e banco de dados Oracle, meus projetos e como entrar em contato. Público: professores, colegas e recrutadores.

## Como abrir
Baixe a pasta e abra `index.html` no navegador. Não precisa instalar nada.

## Estrutura
| Arquivo | Conteúdo |
|---|---|
| `index.html` | Estrutura e conteúdo |
| `css/style.css` | Cores, layout e responsividade |
| `js/script.js` | Interações e manipulação do DOM |
| `prototipo/` | Wireframe (SVG e PNG) |

## Protótipo
Wireframe de baixa fidelidade em duas versões, computador e celular. Define a ordem do conteúdo antes das cores e dos detalhes.

![Wireframe](prototipo/wireframe.png)

## Etapas
1. Levantamento dos requisitos e do público.
2. Wireframe e ordem das seções.
3. Estrutura em HTML semântico.
4. Estilos em CSS, começando pelo celular.
5. Interações em JavaScript.
6. Testes em telas de computador e celular.

## Decisões de UX e UI
| Decisão | Motivo |
|---|---|
| Página única com menu de âncoras | Pouco conteúdo, acesso rápido |
| Ordem: apresentação, sobre, habilidades, projetos, contato | Do contexto até a ação |
| Poucas cores, uma de destaque | Hierarquia clara |
| Fonte comum (Segoe UI ou Arial) | Carrega rápido e é legível |
| Menu recolhido no celular | Economiza espaço |
| Aviso no formulário e foco no campo com erro | A pessoa sabe o que corrigir |

## Acessibilidade
- `lang="pt-BR"`, elementos semânticos e hierarquia de títulos
- `label` em todos os campos
- `aria-expanded`, `aria-pressed` e `role="status"`
- Navegação por teclado com botões e links nativos
- Cores com bom contraste nos dois temas

## Funcionalidades em JavaScript
Menu do celular, tema claro/escuro, filtro de projetos, validação do formulário e cálculo da idade.

## Limitações
O site não tem servidor. O formulário abre o aplicativo de e-mail do visitante com a mensagem preenchida.

## Ferramentas de apoio
Código, wireframe e documentação elaborados com apoio de inteligência artificial (Claude).
