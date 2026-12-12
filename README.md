# Escala da 41ª Geração

Site da escala de plantões dos bananinhas da 41ª geração do SAMU 192 Sergipe.

Link: https://samuplantoes.github.io/escala/

## Como atualizar

- **Escala e bases:** edite `escala-41.js`. Cada linha de `plantoes` é uma semana (segunda a domingo), e cada linha de `bases` diz em qual base cada ofício fica naquela semana.
- **Nomes da equipe:** preencha `equipe` em `escala-41.js`, por exemplo `D1: { Medicina: "Fulana", Enfermagem: "Ciclano", Extra: "Beltrana" }`.
- **Link da 40ª geração:** fica no rodapé do `index.html` (samuplantoes.streamlit.app).

## Publicar no GitHub Pages

Settings → Pages → Source: "Deploy from a branch" → Branch: `main`, pasta `/ (root)` → Save.

## Testar outra data

Abra o site com `?hoje=2027-02-15` no fim do link para ver como ele fica naquele dia.
