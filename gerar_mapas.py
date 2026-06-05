#!/usr/bin/env python3
"""Gera os arquivos HTML dos mapas temáticos interativos.
   Uso: python3 gerar_mapas.py
"""
import os, json

OUT = os.path.dirname(os.path.abspath(__file__))

TEMPLATE = """\
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Mapa {numero} — {titulo}</title>
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"/>
  <link rel="stylesheet" href="css/mapa.css"/>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
</head>
<body>
<div id="app"></div>
<script src="js/mapa-lib.js"></script>
<script>
initMapa({json_config});
</script>
</body>
</html>
"""

MAPS = [
  {
    "numero": "5.1",
    "titulo": "Mapa de Potencial Espeleológico",
    "escala": "1:200.000",
    "revisao": "00",
    "folha": "01",
    "pdfFile": "Mapa_5.1_BR259ES_Prospecacao_Espeleo_Potencial.pdf",
    "mainLayer": "potencial",
    "layers": [
      {"id":"uf","on":True},
      {"id":"municipios","on":True},
      {"id":"buffer10","on":True},
      {"id":"potencial","on":True},
      {"id":"massa","on":True},
      {"id":"hidro","on":False},
      {"id":"rodovias","on":False},
      {"id":"eixo","on":True},
      {"id":"km","on":True},
      {"id":"cavidades","on":True},
      {"id":"morcego","on":True},
    ]
  },
  {
    "numero": "5.2",
    "titulo": "Mapa de Áreas de Ocorrência de Cavidades",
    "escala": "1:200.000",
    "revisao": "00",
    "folha": "01",
    "pdfFile": "Mapa_5.2_BR259ES_Prospeccao_Espeleo_ocorrencia.pdf",
    "mainLayer": "potencial",
    "layers": [
      {"id":"uf","on":True},
      {"id":"municipios","on":True},
      {"id":"buffer10","on":True},
      {"id":"potencial","on":True},
      {"id":"litologias","on":False},
      {"id":"massa","on":True},
      {"id":"eixo","on":True},
      {"id":"km","on":True},
      {"id":"cavidades","on":True},
      {"id":"morcego","on":True},
    ]
  },
  {
    "numero": "5.3",
    "titulo": "Mapa Geológico",
    "escala": "1:200.000",
    "revisao": "00",
    "folha": "01",
    "pdfFile": "Mapa_5.3_BR259ES_Prospeccao_Espeleo_Geologia.pdf",
    "mainLayer": "estruturas",
    "layers": [
      {"id":"uf","on":True},
      {"id":"municipios","on":True},
      {"id":"buffer10","on":True},
      {"id":"litologias","on":True},
      {"id":"estruturas","on":True},
      {"id":"massa","on":True},
      {"id":"eixo","on":True},
      {"id":"km","on":False},
      {"id":"cavidades","on":True},
      {"id":"morcego","on":True},
    ]
  },
  {
    "numero": "5.4",
    "titulo": "Mapa Geomorfológico",
    "escala": "1:200.000",
    "revisao": "00",
    "folha": "01",
    "pdfFile": "Mapa_5.4_BR259ES_Prospeccao_Espeleo_Geomorfologia.pdf",
    "mainLayer": "geomorfologia",
    "layers": [
      {"id":"uf","on":True},
      {"id":"municipios","on":True},
      {"id":"buffer10","on":True},
      {"id":"geomorfologia","on":True},
      {"id":"massa","on":True},
      {"id":"hidro","on":True},
      {"id":"eixo","on":True},
      {"id":"km","on":True},
      {"id":"cavidades","on":True},
      {"id":"morcego","on":True},
    ]
  },
  {
    "numero": "5.5",
    "titulo": "Mapa de Declividade",
    "escala": "1:200.000",
    "revisao": "00",
    "folha": "01",
    "pdfFile": "Mapa_5.5_BR259ES_Prospeccao_Espeleo_Declividade.pdf",
    "mainLayer": "declividade",
    "layers": [
      {"id":"uf","on":True},
      {"id":"municipios","on":True},
      {"id":"buffer10","on":True},
      {"id":"declividade","on":True},
      {"id":"eixo","on":True},
      {"id":"km","on":True},
      {"id":"cavidades","on":True},
      {"id":"morcego","on":True},
    ]
  },
  {
    "numero": "5.7",
    "titulo": "Mapa de Recursos Hídricos",
    "escala": "1:200.000",
    "revisao": "00",
    "folha": "01",
    "pdfFile": "Mapa_5.7_BR259ES_Prospecao_Espeleo_Rec_Hidricos.pdf",
    "mainLayer": None,
    "layers": [
      {"id":"uf","on":True},
      {"id":"municipios","on":True},
      {"id":"buffer10","on":True},
      {"id":"massa","on":True},
      {"id":"hidro","on":True},
      {"id":"eixo","on":True},
      {"id":"km","on":True},
      {"id":"cavidades","on":True},
      {"id":"morcego","on":True},
    ]
  },
  {
    "numero": "5.8",
    "titulo": "Mapa Pedológico",
    "escala": "1:200.000",
    "revisao": "00",
    "folha": "01",
    "pdfFile": "Mapa_5.8_BR259ES_Prospeccao_Espeleo_Pedologia.pdf",
    "mainLayer": "pedologia",
    "layers": [
      {"id":"uf","on":True},
      {"id":"municipios","on":True},
      {"id":"buffer10","on":True},
      {"id":"pedologia","on":True},
      {"id":"massa","on":True},
      {"id":"eixo","on":True},
      {"id":"km","on":True},
      {"id":"cavidades","on":True},
      {"id":"morcego","on":True},
    ]
  },
  {
    "numero": "5.9",
    "titulo": "Mapa de Uso e Ocupação do Solo",
    "escala": "1:200.000",
    "revisao": "00",
    "folha": "01",
    "pdfFile": "Mapa_5.9_BR259ES_Prospeccao_Espeleo_Uso_Solo.pdf",
    "mainLayer": "mapbiomas",
    "layers": [
      {"id":"uf","on":True},
      {"id":"municipios","on":True},
      {"id":"buffer10","on":True},
      {"id":"mapbiomas","on":True},
      {"id":"eixo","on":True},
      {"id":"km","on":True},
      {"id":"cavidades","on":True},
      {"id":"morcego","on":True},
    ]
  },
  {
    "numero": "5.10",
    "titulo": "Mapa de Potencial Espeleológico Revisado",
    "escala": "1:130.000",
    "revisao": "00",
    "folha": "01",
    "pdfFile": "Mapa_5.10_BR259ES_Prospeccao_Espeleo_Potencial_Revisado.pdf",
    "mainLayer": "potencial_rev",
    "layers": [
      {"id":"uf","on":True},
      {"id":"municipios","on":True},
      {"id":"potencial_rev","on":True},
      {"id":"ape","on":True},
      {"id":"massa","on":True},
      {"id":"hidro","on":False},
      {"id":"eixo","on":True},
      {"id":"km","on":True},
      {"id":"cavidades","on":True},
      {"id":"morcego","on":True},
    ]
  },
  {
    "numero": "5.11",
    "titulo": "Mapa de Potencial Espeleológico Revisado — APE",
    "escala": "1:20.000",
    "revisao": "01",
    "folha": "1/9",
    "pdfFile": "Mapa_5.11_BR259ES_Prospeccao_Espeleo_Potencial_Revisado_APE.pdf",
    "mainLayer": "potencial_rev",
    "view": [-19.62, -40.71, 12],
    "layers": [
      {"id":"uf","on":True},
      {"id":"municipios","on":True},
      {"id":"potencial_rev","on":True},
      {"id":"faixadominio","on":True},
      {"id":"ape","on":True},
      {"id":"massa","on":True},
      {"id":"hidro","on":True},
      {"id":"eixo","on":True},
      {"id":"km","on":True},
      {"id":"cavidades","on":True},
      {"id":"morcego","on":True},
    ]
  },
  {
    "numero": "6.1",
    "titulo": "Mapa de Esforço Prospectivo",
    "escala": "1:80.000",
    "revisao": "00",
    "folha": "01",
    "pdfFile": "Mapa_6.1_BR259ES_Prospeccao_Espeleo_Esforco_Prospectivo.pdf",
    "mainLayer": "potencial_rev02",
    "layers": [
      {"id":"uf","on":True},
      {"id":"municipios","on":True},
      {"id":"potencial_rev02","on":True},
      {"id":"faixadominio","on":True},
      {"id":"ape","on":True},
      {"id":"massa","on":True},
      {"id":"hidro","on":True},
      {"id":"eixo","on":True},
      {"id":"km","on":True},
      {"id":"caminhamento","on":True},
      {"id":"entrevistas","on":True},
      {"id":"pontos","on":True},
      {"id":"cavidades","on":True},
      {"id":"morcego","on":True},
    ]
  },
  {
    "numero": "6.2",
    "titulo": "Mapa de Prospecção Espeleológica",
    "escala": "1:20.000",
    "revisao": "01",
    "folha": "1/9",
    "pdfFile": "Mapa_6.2_BR259ES_Prospeccao_Espeleo_Prospeccao.pdf",
    "mainLayer": "potencial_rev02",
    "view": [-19.62, -40.71, 12],
    "layers": [
      {"id":"uf","on":True},
      {"id":"municipios","on":True},
      {"id":"potencial_rev02","on":True},
      {"id":"faixadominio","on":True},
      {"id":"ape","on":True},
      {"id":"massa","on":True},
      {"id":"hidro","on":True},
      {"id":"eixo","on":True},
      {"id":"km","on":True},
      {"id":"caminhamento","on":True},
      {"id":"entrevistas","on":True},
      {"id":"pontos","on":True},
      {"id":"cavidades","on":True},
      {"id":"morcego","on":True},
    ]
  },
]

def to_js(obj, indent=2):
    """Convert Python dict/list to JS object literal (handles None → null, True → true)."""
    if obj is None:   return "null"
    if obj is True:   return "true"
    if obj is False:  return "false"
    if isinstance(obj, str):  return json.dumps(obj, ensure_ascii=False)
    if isinstance(obj, (int,float)): return str(obj)
    if isinstance(obj, list):
        items = [to_js(i) for i in obj]
        return "[\n" + ",\n".join("  " + i for i in items) + "\n]"
    if isinstance(obj, dict):
        pairs = []
        for k, v in obj.items():
            pairs.append(f"  {k}:{to_js(v)}")
        return "{\n" + ",\n".join(pairs) + "\n}"
    return str(obj)

def generate(m):
    fname = f"mapa_{m['numero']}.html"
    cfg = dict(m)  # copy
    js = to_js(cfg)
    html = TEMPLATE.format(
        numero=m["numero"],
        titulo=m["titulo"],
        json_config=js
    )
    path = os.path.join(OUT, fname)
    with open(path, "w", encoding="utf-8") as f:
        f.write(html)
    print(f"  ✓  {fname}")
    return fname

if __name__ == "__main__":
    print("Gerando mapas interativos…")
    generated = []
    for m in MAPS:
        generated.append(generate(m))
    print(f"\nGerados: {len(generated)} arquivos")
    print("\nAtualizar index.html: adicione os links interativos:")
    for m, fname in zip(MAPS, generated):
        print(f"  Mapa {m['numero']}: {fname}")
