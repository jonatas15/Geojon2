# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **GIS data repository + interactive web dashboard** for the speleological (cave/karst) prospection study of the BR-259/ES highway in Espírito Santo, Brazil — *Prospecção Espeleológica da BR-259/ES*. It is an environmental compliance study (DNIT / PROSUL, April 2026) assessing the potential for natural cave formations within the highway's area of influence.

**Route:** km 0,0 (João Nena/Ibiraçu) → km 106,3 (Baixo Guandu / Aimorés-MG)  
**Datum:** SIRGAS 2000 / UTM Fuso 24S  
**Cavidades mapeadas:** Gruta Casa Branca, Abrigo C2 (CANIE), Gruta do Morcego (campo PROSUL)

## Running the Dashboard

```bash
python3 -m http.server 8765
# Open: http://localhost:8765/index.html
```

The server must be running for all `fetch()` calls to GeoJSON files in `data/` to work. Opening HTML files directly via `file://` will fail CORS.

## File Structure

```
index.html              Dashboard principal (KPIs, mapa Leaflet, Chart.js, galeria de mapas)
docs.html               Documentação técnica (base legal, metodologia, glossário)
mapa_3.1.html           Mapa interativo de Localização (standalone, sem mapa-lib.js)
mapa_5.1.html           Potencial Espeleológico
mapa_5.2.html           Ocorrência de Cavidades
mapa_5.3.html           Geológico (litologias + estruturas)
mapa_5.4.html           Geomorfológico
mapa_5.5.html           Declividade
mapa_5.7.html           Recursos Hídricos
mapa_5.8.html           Pedológico
mapa_5.9.html           Uso e Ocupação do Solo (MapBiomas 2023)
mapa_5.10.html          Potencial Revisado — corredor
mapa_5.11.html          Potencial Revisado — APE (detalhe 1:20.000)
mapa_6.1.html           Esforço Prospectivo
mapa_6.2.html           Prospecção Espeleológica (resultado final)
css/mapa.css            Estilos compartilhados por todos os mapas temáticos
js/mapa-lib.js          Biblioteca compartilhada: paletas, estilos, popups, legendas, initMapa()
gerar_mapas.py          Gerador: edite as configs e execute para regenerar os HTMLs 5.x/6.x
data/                   GeoJSONs convertidos dos shapefiles (prontos para consumo web)
```

### Regenerar mapas temáticos após mudança de dados ou estilo

```bash
python3 gerar_mapas.py   # recria todos os mapa_5.x.html e mapa_6.x.html
```

Os HTMLs gerados são ~40 linhas cada: apenas chamam `initMapa(config)` da lib. Toda a lógica de estilo, popup e legenda está em `js/mapa-lib.js`.

## Arquitetura dos Mapas Interativos

### mapa_3.1.html (standalone)
Criado manualmente antes da lib ser desenvolvida. Carrega os mesmos GeoJSONs via `fetch()` mas tem toda a lógica embutida. Não usa `css/mapa.css` nem `js/mapa-lib.js`.

### mapa_5.x.html / mapa_6.x.html (gerados)
Cada arquivo chama `initMapa(cfg)` com uma config JSON que define:
- `numero`, `titulo`, `escala`, `revisao`, `folha`, `data`, `pdfFile`
- `mainLayer` — ID da camada principal (define qual legenda temática aparece na sidebar)
- `layers[]` — lista de `{id, on}` referenciando camadas pré-definidas em `LAYER_DEFS`
- `view` (opcional) — `[lat, lon, zoom]`; omitido = auto-fit ao buffer

### js/mapa-lib.js — funções exportadas
| Função | Uso |
|--------|-----|
| `initMapa(cfg)` | Monta DOM, Leaflet, sidebar, carrega layers |
| `getStyle(id, feat)` | Retorna style Leaflet por layer ID + feature |
| `getPopup(id, props)` | HTML de popup com atributos reais |
| `buildLayer(id, geojson)` | Instancia L.geoJSON, L.layerGroup, marcadores |
| `buildLegendHTML(id)` | HTML da legenda temática para a sidebar |

### IDs de camadas disponíveis em LAYER_DEFS
`uf`, `municipios`, `buffer10`, `potencial`, `potencial_rev`, `potencial_rev02`,
`litologias`, `estruturas`, `geomorfologia`, `declividade`, `pedologia`, `mapbiomas`,
`hidro`, `massa`, `rodovias`, `eixo`, `km`, `ape`, `faixadominio`,
`caminhamento`, `entrevistas`, `pontos`, `cavidades`, `morcego`

## Dados GeoJSON em data/

Todos convertidos com `ogr2ogr` a partir de `Dados_shapefiles.zip` (pasta `GCS/`, SIRGAS 2000 / EPSG:4674 → EPSG:4326). Simplificados para uso web.

| Arquivo | Origem | Notas |
|---------|--------|-------|
| `eixo.geojson` | `Eixo_BR_259ES.shp` | 3 features: Eixo Principal + 2 variantes |
| `km.geojson` | `Km_V2.shp` | 36 marcos; campo `Km` em formato BR (`"89,84"`) |
| `cavidades.geojson` | `Cavidades_naturais.shp` | 2 pts: Gruta Casa Branca + Abrigo C2 |
| `gruta_morcego.geojson` | `gruta_morcego.shp` | Coordenadas levantadas em campo (PROSUL) |
| `buffer10km.geojson` | `Buffer_10km.shp` | Polígono da área de estudo |
| `ape.geojson` | `APE.shp` | APE — 250 m cada lado |
| `faixa_dominio.geojson` | `Faixa_dominio.shp` | ADA — faixa de domínio |
| `municipios.geojson` | `BR_Municipios_2024.shp` | 11 municípios; campos: `NM_MUN`, `SIGLA_UF`, `AREA_KM2` |
| `uf.geojson` | `BR_UF_2021.shp` | Limites estaduais (ES + MG) |
| `potencial.geojson` | `Potencial_cavidades.shp` | Campo classificação: `GRAU_DE_PO` |
| `potencial_revisado.geojson` | `Potencial_cavidades_revisado_V2_APE.shp` | Rev. 01; 131 features |
| `potencial_revisado_02.geojson` | `Potencial_cavidades_revisado_V2_APE_02.shp` | Rev. 02 (final campo); 186 features |
| `litologias.geojson` | `Litologias.shp` | Campo exibição: `nome_unida`; 60 unidades na área |
| `estruturas.geojson` | `Estruturas_geologicas.shp` | Campo: `ESTRUTURA` (23 tipos) |
| `geomorfologia.geojson` | `Geomorfologia.shp` | Campo: `nm_unidade` (22 unidades) |
| `declividade.geojson` | `declividade.shp` | Campo: `Classe`; 6 classes; arquivo ~9 MB (raster→vector) |
| `pedologia.geojson` | `Pedologia.shp` | Campo: `legenda` (23 classes) |
| `mapbiomas.geojson` | `mapbiomas.shp` | Campo: `Classe`; MapBiomas Col. 9 / 2023; 14 classes |
| `hidrografia.geojson` | `Hidrografia.shp` | 621 linhas simplificadas |
| `massa_dagua.geojson` | `Massa_dagua.shp` | 128 polígonos |
| `rodovias.geojson` | `Rodovias.shp` | Campos chave: `vl_br`, `sg_uf`, `vl_km_inic`, `vl_km_fina` |
| `caminhamento.geojson` | `Caminhamento_APE.shp` | 145 transectos; campo `Potencial` |
| `entrevistas.geojson` | `Entrevistas.shp` | 42 pontos de entrevista |
| `pontos_controle.geojson` | `Pontos_Controle.shp` | 37 pontos de controle GPS |

### Atenção: arquivos pesados
`declividade.geojson` (~9 MB) e `mapbiomas.geojson` (~800 KB) são derivados de raster e resistem a simplificação agressiva. Carregam em 3–8 s no servidor local — spinner de loading já implementado na lib.

## Paletas de Cores (js/mapa-lib.js)

| Constante | Aplicação |
|-----------|-----------|
| `POTENTIAL_COLORS` | `GRAU_DE_PO`: Muito Alto `#7B0D0D` → Ocorrência Improvável `#3A7BAD` |
| `SLOPE_COLORS` | `Classe` de declividade: verde → vermelho escuro |
| `GEOMORPH_COLORS` | `nm_unidade` de geomorfologia |
| `MAPBIOMAS_COLORS` | `Classe` MapBiomas — cores aproximadas ao padrão oficial |
| `PEDOLOGIA_COLORS` | `legenda` — solos por ordem/subordem |
| `ESTRUTURA_COLORS` | `ESTRUTURA` — falhas, fraturas, zonas de cisalhamento |
| `litologiaColor(nome)` | Função: cor por regex no nome da unidade litológica |

## Tarefas pendentes / próximos passos

- **Mapa 5.6 (Hipsométrico)** não foi implementado interativamente — requer MDT raster (não há shapefile vetorial equivalente no repositório).
- `mapa_3.1.html` pode ser refatorado para usar `css/mapa.css` + `js/mapa-lib.js` (atualmente standalone).
- Os campos `CREA` e `CPF` aparecem em vários shapefiles de PROSUL — não exibir em popups públicos.
- Para re-exportar os GeoJSONs a partir dos shapefiles originais: extrair `Dados_shapefiles.zip` em `/tmp/geojon2_shp/` e usar `ogr2ogr` com os parâmetros documentados em `gerar_mapas.py`.

## PDF Maps (originais)

| Arquivo | Tema |
|---------|------|
| `Mapa_3.1_*_Localizacao.pdf` | Localização |
| `Mapa_5.1_*_Potencial.pdf` | Potencial Espeleológico |
| `Mapa_5.2_*_ocorrencia.pdf` | Ocorrência de Cavidades |
| `Mapa_5.3_*_Geologia.pdf` | Geológico |
| `Mapa_5.4_*_Geomorfologia.pdf` | Geomorfológico |
| `Mapa_5.5_*_Declividade.pdf` | Declividade |
| `Mapa_5.6_*_Hipsometria.pdf` | Hipsométrico |
| `Mapa_5.7_*_Rec_Hidricos.pdf` | Recursos Hídricos |
| `Mapa_5.8_*_Pedologia.pdf` | Pedológico |
| `Mapa_5.9_*_Uso_Solo.pdf` | Uso e Ocupação do Solo |
| `Mapa_5.10_*_Potencial_Revisado.pdf` | Potencial Revisado — corredor |
| `Mapa_5.11_*_Potencial_Revisado_APE.pdf` | Potencial Revisado — APE |
| `Mapa_6.1_*_Esforco_Prospectivo.pdf` | Esforço Prospectivo |
| `Mapa_6.2_*_Prospeccao.pdf` | Prospecção Espeleológica (resultado final) |

## Dados Espaciais Originais

**`Dados_shapefiles.zip`** — Shapefiles em duas projeções:
- `GCS/` — SIRGAS 2000 EPSG:4674 (lat/lon) — usar para conversão GeoJSON
- `UTM/` — SIRGAS 2000 / UTM 24S EPSG:31984 — usar para cálculos métricos no QGIS

**`BR259ES - Prospecao Espeleolgica.kmz`** — Visualização Google Earth com simbologia original PROSUL.
