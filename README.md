# Portfólio · Amanda Andrade Aires

Site de portfólio em inglês, feito com [Astro](https://astro.build), publicado na Vercel.

## Como publicar na Vercel (uma vez só)

1. Entre em https://vercel.com/new com a sua conta do GitHub.
2. Em **Import Git Repository**, escolha `portfolio-pm-aandradeaires` e clique em **Import**.
3. A Vercel reconhece o Astro sozinha. Não mude nada e clique em **Deploy**.
4. Quando terminar, copie o endereço que ela der (algo como `https://portfolio-techproduct-amandaaires.vercel.app`).
5. Se um dia mudar o endereço (por exemplo, com domínio próprio), troque `https://portfolio-techproduct-amandaaires.vercel.app` em `astro.config.mjs` e `public/robots.txt`.
6. Para o Google achar o site: no [Google Search Console](https://search.google.com/search-console), adicione o endereço e envie o sitemap `/sitemap-index.xml`.

Depois disso, toda mudança salva no GitHub é publicada sozinha em cerca de 1 minuto.

## Idiomas (EN, ES, PT)

O site tem três idiomas: inglês (padrão, em `/`), espanhol (`/es`) e português (`/pt`). O seletor fica no topo.
Quando mudar um fato, mude nos três lugares:
- textos, experiências e formação: `src/data/site.ts` (EN), `src/data/site.es.ts` (ES) e `src/data/site.pt.ts` (PT);
- cases: `src/content/cases/` (EN), `src/content/cases/es/` e `src/content/cases/pt/`;
- menu, botões e títulos: `src/i18n/ui.ts`.
As certificações ficam só em `src/data/site.ts` e valem para os três idiomas.

## Onde editar

| O que mudar | Arquivo |
|---|---|
| Nome, cargo, frase de abertura, LinkedIn, newsletter | `src/data/site.ts` (topo) |
| As três frentes da home | `src/data/site.ts` (`focusAreas`) |
| Experiências (página About) | `src/data/site.ts` (`experience`) |
| Certificações | `src/data/site.ts` (`certifications`) |
| Texto longo do About | `src/pages/about.astro` |
| Cada case | `src/content/cases/*.md` |

Para editar pelo navegador: abra o arquivo no GitHub, clique no lápis, mude o texto e clique em **Commit changes**.

### Quando passar numa certificação

Em `src/data/site.ts`, na certificação: troque `status: 'in-progress'` por `status: 'done'` e cole o link da credencial em `url`.

### Formato dos cases

Cada case tem, no topo do arquivo: `label` (etiqueta, ex.: "AI · PRODUCT OPS"), `challenge` (o desafio), `solution` (o que você fez) e `results` (lista de resultados). Onde estiver escrito `PREENCHER` num comentário (linha com `#`), é o lugar do seu número: troque o resultado pela versão com o número quando tiver a prova.

### Quando um case ficar pronto

No arquivo do case em `src/content/cases/`:
- troque `status: "in-progress"` por `status: "published"`;
- apague o parágrafo que começa com `>` ("This case study is being written");
- coloque os links públicos em `sources`, assim:

```yaml
sources:
  - label: "Banco Central: Piloto Drex"
    url: "https://..."
```

Para criar um case novo, copie um arquivo `.md`, mude o nome do arquivo (vira o endereço da página) e o `order` (posição na lista).

## Regra do site

Só entra o que tem prova: link público, documento ou artefato. Nada interno do empregador e nenhum número inventado.

## Rodar no computador (opcional)

```bash
npm install
npm run dev
```
