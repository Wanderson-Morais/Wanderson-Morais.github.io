# Portfólio — Wanderson Morais

Portfólio interativo de **Wanderson Morais**, desenvolvedor full stack, em forma de mapa antigo de RPG desenhado a nanquim.

O visitante percorre a página como um aventureiro: a trilha pontilhada se desenha conforme a rolagem, o personagem caminha entre as regiões, a névoa de "terra incógnita" se dissolve e cada local revela uma seção do portfólio.

| Região | Seção |
| --- | --- |
| Acampamento Inicial | Apresentação |
| Vila de Origem | Sobre mim |
| Biblioteca Arcana | Habilidades |
| Fortaleza dos Projetos | Projetos |
| Campo de Treinamento | QA e testes |
| Guilda dos Aventureiros | Experiência |
| Porto de Destino | Contato |

## Tecnologias

HTML5, CSS3, JavaScript puro (módulos ES) e SVG. Sem frameworks, sem backend e sem etapa de build.

## Como executar

Os módulos JavaScript precisam de um servidor local (abrir o arquivo direto no navegador não funciona):

```bash
python3 -m http.server 8000
# depois acesse http://localhost:8000
```

## Publicar no GitHub Pages

Em **Settings → Pages**, escolha **Deploy from a branch**, a branch `main` e a pasta `/ (root)`.

## Estrutura

```text
index.html            estrutura e conteúdo das seções
css/style.css         visual, animações e layout
js/main.js            inicialização
js/data.js            regiões da jornada e habilidades (dados editáveis)
js/map.js             geometria da trilha e pausas em cada região
js/journey.js         progresso pela rolagem: trilha, aventureiro, névoa e bússola
js/navigation.js      rolagem suave e pergaminho de habilidades
assets/mapa/          ilustração do mapa em SVG (dividida em 4 partes)
assets/favicon.svg    ícone
```

## Editar o conteúdo

- Textos das seções (sobre, projetos, experiência, contato): `index.html`.
- Habilidades e onde cada uma foi usada: `js/data.js`.

## Acessibilidade

Navegação por teclado, foco visível, menu de regiões e respeito à preferência de movimento reduzido do sistema (sem rolagem animada nem animações).
