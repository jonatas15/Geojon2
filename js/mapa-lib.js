/* ═══════════════════════════════════════════════════════════════
   mapa-lib.js — Biblioteca compartilhada dos Mapas Interativos
   BR-259/ES · Prospecção Espeleológica · DNIT/PROSUL · 2026
   ═══════════════════════════════════════════════════════════════ */

/* ── PALETAS DE CORES ─────────────────────────────────────── */
const POTENTIAL_COLORS = {
  'Muito Alto':           '#7B0D0D',
  'Alto':                 '#C44400',
  'Médio':                '#C79B00',
  'Baixo':                '#4A7C3F',
  'Ocorrência Improvável':'#3A7BAD',
};
const POTENTIAL_LEGEND = [
  {c:'#7B0D0D',l:'Muito Alto'},{c:'#C44400',l:'Alto'},
  {c:'#C79B00',l:'Médio'},{c:'#4A7C3F',l:'Baixo'},
  {c:'#3A7BAD',l:'Ocorrência Improvável'},
];

const SLOPE_COLORS = {
  '0 – 3 - Plano':             '#4DAF4A',
  '>3 – 8 - Suave ondulado':   '#ADDD8E',
  '>8 – 20 - Ondulado':        '#FEE08B',
  '>20 – 45 - Forte ondulado': '#F46D43',
  '>45 – 75 - Montanhoso':     '#D73027',
  '>75 - Escarpado':           '#7B0D0D',
};
const SLOPE_LEGEND = [
  {c:'#4DAF4A',l:'0 – 3%  (Plano)'},{c:'#ADDD8E',l:'3 – 8%  (Suave ondulado)'},
  {c:'#FEE08B',l:'8 – 20%  (Ondulado)'},{c:'#F46D43',l:'20 – 45%  (Forte ondulado)'},
  {c:'#D73027',l:'45 – 75%  (Montanhoso)'},{c:'#7B0D0D',l:'> 75%  (Escarpado)'},
];

const GEOMORPH_COLORS = {
  'Bloco Montanhoso dos Pontões Capixabas e Mineiros':'#B5651D',
  'Corpo d\'água continental':                         '#4A90D9',
  'Depressão Interplanáltica do Médio Rio Doce':       '#6DAA5E',
  'Morros e Montanhas do Centro-Sul Capixaba':         '#C06090',
  'Patamar do Centro-Norte Capixaba':                  '#76C876',
  'Planícies e Terraços Fluviais':                     '#A8D8A8',
  'Planícies e Terraços Fluviais do Rio Doce':         '#87CEEB',
  'Pontões das Bacias dos Rios Doce e Itapemirim':     '#8B6CD8',
  'Tabuleiros Costeiros do Brasil Centro-Oriental':    '#C4A06B',
  'Colinas e Maciços Costeiros Capixabas':             '#D2B48C',
  'Delta do Rio Doce':                                 '#5BC8DC',
  'Depressão do Rio Itapemirim':                       '#8FBC8F',
  'Depressão dos Rios Pomba e Muriaé':                 '#9CAF88',
  'Patamar de Colinas Aplanadas do Mucuri e Adjacências':'#78C878',
  'Patamar do Divisor dos Rios Doce, Mucuri e São Mateus':'#7CB97C',
  'Patamares Escalonados da Serra do Caparaó':         '#8DAE5A',
  'Planalto Dissecado Suaçuí Grande':                  '#9B7B5A',
  'Planalto da Pedra Azul Capixaba':                   '#A07850',
  'Planalto da Zona Metalúrgica Mineira':              '#A87340',
  'Planícies Litorâneas':                              '#E8D888',
  'Serra do Caparaó':                                  '#C07840',
  'Serranias da Zona da Mata Mineira':                 '#C89050',
};

const MAPBIOMAS_COLORS = {
  '1.1 Formação Florestal':               '#1F8D49',
  '1.2. Formação Savânica':               '#7DC975',
  '2.1. Campo Alagado e Área Pantanosa':  '#45C2A5',
  '2.4. Afloramento Rochoso':             '#AD5100',
  '3.1. Pastagem':                        '#F5EEB5',
  '3.2.1.5. Outras Lavouras Temporárias':'#D4C8A8',
  '3.2.2.1. Café':                        '#C59B3C',
  '3.2.2.4. Outras Lavouras Perenes':     '#BAB37B',
  '3.3. Silvicultura':                    '#7A7A3A',
  '3.4. Mosaico de Usos':                 '#FFEFC3',
  '4.2. Área Urbanizada':                 '#D4271E',
  '4.4. Outras Áreas não Vegetadas':      '#9C9C9C',
  '5.1 Rio, Lago e Oceano':              '#4A9DD4',
  '-':                                    '#F0F0F0',
};

const PEDOLOGIA_COLORS = {
  'CXbd - Cambissolo Háplico Tb Distrófico':           '#C89870',
  'CXbe - Cambissolo Háplico Tb Eutrófico':            '#D4A47A',
  'CXve - Cambissolo Háplico Ta Eutrófico':            '#DC9060',
  'CYbe - Cambissolo Flúvico Tb Eutrófico':            '#E8B888',
  'LAd - Latossolo Amarelo Distrófico':                '#D4A520',
  'LVAd - Latossolo Vermelho-Amarelo Distrófico':      '#CD853F',
  'LVw - Latossolo Vermelho Ácrico':                   '#B8563A',
  'NVe - Nitossolo Vermelho Eutrófico':                '#A03030',
  'PAd - Argissolo Amarelo Distrófico':                '#D4983A',
  'PAdx - Argissolo Amarelo Distrocoeso':              '#C88C30',
  'PVAd - Argissolo Vermelho-Amarelo Distrófico':      '#C27B3A',
  'PVAe - Argissolo Vermelho-Amarelo Eutrófico':       '#D08040',
  'PVe - Argissolo Vermelho Eutrófico':                '#C06030',
  'RLd - Neossolo Litólico Distrófico':                '#A09080',
  'RQg - Neossolo Quartzarênico Hidromórfico':         '#E0D4B0',
  'RQo - Neossolo Quartzarênico Órtico':               '#E8DEB8',
  'GXbd - Gleissolo Háplico Tb Distrófico':            '#7EB4D4',
  'GZn - Gleissolo Sálico Sódico':                     '#7AC4E4',
  'GZo - Gleissolo Sálico Órtico':                     '#80C8E8',
  'ESKg - Espodossolo Ferri-Humilúvico Hidromórfico':  '#E0C080',
  'AR - Afloramentos De Rochas':                       '#808080',
  'Corpo d\'água continental':                         '#4A90D9',
  'Área Urbana':                                       '#E05050',
};

const ESTRUTURA_COLORS = {
  'Anticlinal ou antiforme':                       '#228B22',
  'Sinclinal ou sinforme':                         '#2E8B57',
  'Dique':                                         '#8B0000',
  'Falha contracional':                            '#FF6600',
  'Falha extensional (normal)':                    '#CC4400',
  'Falha extensional aproximada':                  '#CC4400',
  'Falha ou fratura':                              '#888888',
  'Falha ou fratura aproximada':                   '#AAAAAA',
  'Falha ou zona de cisalhamento aproximada':      '#999999',
  'Falha ou zona de cisalhamento transpressional sinistral':'#9932CC',
  'Falha ou zona de cisalhamento transtracional dextral':   '#8B008B',
  'Falha transcorrente dextral':                   '#8B4513',
  'Falha transcorrente sinistral':                 '#A0522D',
  'Fratura':                                       '#AAAAAA',
  'Lineamentos estruturais: traços de superfícies S':'#B8860B',
  'Zona de cisalhamento compressional':            '#FF4500',
  'Zona de cisalhamento compressional aproximada': '#FF6347',
  'Zona de cisalhamento indiscriminada':           '#CD853F',
  'Zona de cisalhamento transcorrente':            '#8B6914',
  'Zona de cisalhamento transcorrente aproximada': '#A08030',
  'Zona de cisalhamento transcorrente dextral':    '#7B4F00',
  'Zona de cisalhamento transcorrente sinistral':  '#8B5A00',
  'Zona milonítica':                               '#556B2F',
};

/* ── CORES DE LITOLOGIAS (por tipo de rocha) ──────────────── */
function litologiaColor(nome) {
  if (!nome) return '#CCCCCC';
  const n = nome.toLowerCase();
  if (/dep[oó]sito|aluvion|terraoo|terramos|coluvion|lagunar|fluvio|barreiras|sediment/i.test(n)) return '#E8D4A0';
  if (/leucogranito/.test(n)) return '#FFD0D8';
  if (/granodiorito/.test(n)) return '#FFAABB';
  if (/granito|granite/.test(n)) return '#FFB6C1';
  if (/gnaisse|gnaisso|gnaissico/.test(n)) return '#C890D8';
  if (/ortognaisse/.test(n)) return '#D8A0E8';
  if (/migmatito/.test(n)) return '#C8A0D0';
  if (/quartzito/.test(n)) return '#E8E8D0';
  if (/gabro/.test(n)) return '#556B74';
  if (/diorito/.test(n)) return '#6B7C84';
  if (/norito/.test(n)) return '#5A7070';
  if (/anfibolit/.test(n)) return '#4A6860';
  if (/laterít|cobertura/.test(n)) return '#CD853F';
  if (/metassediment|metapelito/.test(n)) return '#C4B080';
  if (/ven[eê]cia|nova ven/.test(n)) return '#BBA0C8';
  // Hash para os restantes
  let h=0; for(let i=0;i<nome.length;i++) h=(h*31+nome.charCodeAt(i))&0xFFFFFF;
  return `hsl(${h%360},${40+h%30}%,${55+h%15}%)`;
}

/* ── CAMADAS PADRÃO ───────────────────────────────────────── */
const LAYER_DEFS = {
  uf:             { url:'data/uf.geojson',                  label:'Limites Estaduais' },
  municipios:     { url:'data/municipios.geojson',          label:'Limites Municipais' },
  buffer10:       { url:'data/buffer10km.geojson',          label:'Área de Estudo (10 km)' },
  potencial:      { url:'data/potencial.geojson',           label:'Potencial Espeleológico' },
  potencial_rev:  { url:'data/potencial_revisado.geojson',  label:'Potencial Revisado (Rev.01)' },
  potencial_rev02:{ url:'data/potencial_revisado_02.geojson',label:'Potencial Revisado (Rev.02)' },
  litologias:     { url:'data/litologias.geojson',          label:'Unidades Litológicas' },
  estruturas:     { url:'data/estruturas.geojson',          label:'Estruturas Geológicas' },
  geomorfologia:  { url:'data/geomorfologia.geojson',       label:'Unidades Geomorfológicas' },
  declividade:    { url:'data/declividade.geojson',         label:'Declividade (classes)' },
  pedologia:      { url:'data/pedologia.geojson',           label:'Pedologia' },
  mapbiomas:      { url:'data/mapbiomas.geojson',           label:'Uso e Ocupação do Solo' },
  hidro:          { url:'data/hidrografia.geojson',         label:'Hidrografia' },
  massa:          { url:'data/massa_dagua.geojson',         label:'Massa d\'água' },
  rodovias:       { url:'data/rodovias.geojson',            label:'Rodovias' },
  eixo:           { url:'data/eixo.geojson',                label:'BR-259/ES (Eixo)' },
  km:             { url:'data/km.geojson',                  label:'Marcadores de km' },
  ape:            { url:'data/ape.geojson',                 label:'APE — 250 m' },
  faixadominio:   { url:'data/faixa_dominio.geojson',       label:'ADA (Faixa de Domínio)' },
  caminhamento:   { url:'data/caminhamento.geojson',        label:'Caminhamentos de campo' },
  entrevistas:    { url:'data/entrevistas.geojson',         label:'Entrevistas' },
  pontos:         { url:'data/pontos_controle.geojson',     label:'Pontos de Controle' },
  cavidades:      { url:'data/cavidades.geojson',           label:'Cavidades Naturais' },
  morcego:        { url:'data/gruta_morcego.geojson',       label:'Gruta do Morcego' },
};

/* ── ESTILO POR CAMADA ────────────────────────────────────── */
function getStyle(id, feat) {
  switch(id) {
    case 'uf':
      return {color:'#333',weight:1.5,fill:false,opacity:.8};
    case 'municipios':
      return {color:'#555',weight:.8,dashArray:'4,3',fill:false,opacity:.7};
    case 'buffer10':
      return {color:'#CC2200',weight:1.8,dashArray:'8,5',fillColor:'#E87A3E',fillOpacity:.05};
    case 'ape':
      return {color:'#0050AA',weight:1.5,dashArray:'5,3',fillColor:'#4080FF',fillOpacity:.08};
    case 'faixadominio':
      return {color:'#AA6600',weight:1,fillColor:'#FFAA44',fillOpacity:.15};
    case 'massa':
      return {color:'#4A90D9',weight:.5,fillColor:'#9ECAE1',fillOpacity:.75};
    case 'hidro':
      return {color:'#6BAED6',weight:1,opacity:.85};
    case 'potencial':case 'potencial_rev':case 'potencial_rev02': {
      const g = feat.properties.GRAU_DE_PO || '';
      const c = POTENTIAL_COLORS[g] || '#CCCCCC';
      return {fillColor:c,color:'rgba(0,0,0,.15)',weight:.4,fillOpacity:.75};
    }
    case 'geomorfologia': {
      const nm = feat.properties.nm_unidade || '';
      const c = GEOMORPH_COLORS[nm] || '#BBBBBB';
      return {fillColor:c,color:'rgba(0,0,0,.2)',weight:.3,fillOpacity:.7};
    }
    case 'declividade': {
      const cl = feat.properties.Classe || '';
      const c = SLOPE_COLORS[cl] || '#CCCCCC';
      return {fillColor:c,color:'rgba(0,0,0,.1)',weight:.2,fillOpacity:.75};
    }
    case 'pedologia': {
      const lg = feat.properties.legenda || '';
      const c = PEDOLOGIA_COLORS[lg] || '#C8A070';
      return {fillColor:c,color:'rgba(0,0,0,.2)',weight:.3,fillOpacity:.75};
    }
    case 'mapbiomas': {
      const cl = feat.properties.Classe || '';
      const c = MAPBIOMAS_COLORS[cl] || '#F0F0F0';
      return {fillColor:c,color:'rgba(0,0,0,.15)',weight:.3,fillOpacity:.8};
    }
    case 'litologias': {
      const nm = feat.properties.nome_unida || '';
      const c = litologiaColor(nm);
      return {fillColor:c,color:'rgba(0,0,0,.2)',weight:.3,fillOpacity:.75};
    }
    case 'estruturas': {
      const e = feat.properties.ESTRUTURA || '';
      const c = ESTRUTURA_COLORS[e] || '#666';
      return {color:c,weight:1.2,opacity:.85};
    }
    case 'rodovias': {
      const br = feat.properties.vl_br;
      if (['101','474','262','356'].includes(br)) return {color:'#FF8080',weight:1.5,opacity:.9};
      return {color:'#F0B050',weight:1,opacity:.8};
    }
    case 'eixo': {
      const lyr = feat.properties.Layer || '';
      return lyr.includes('EIXO')
        ? {color:'#E0001A',weight:3.5,opacity:1,lineCap:'round',lineJoin:'round'}
        : {color:'#E07020',weight:2,opacity:.9,dashArray:'6,4'};
    }
    case 'caminhamento': {
      const pt = feat.properties.Potencial || '';
      const c = POTENTIAL_COLORS[pt] || '#7B7B7B';
      return {color:c,weight:1.5,opacity:.8,dashArray:'4,2'};
    }
    default:
      return {};
  }
}

/* ── POPUPS ───────────────────────────────────────────────── */
function row(k,v){return v!=null&&v!==''?`<div class="popup-row"><span class="popup-key">${k}</span><span class="popup-val">${v}</span></div>`:''}
function potBadge(g){const c=POTENTIAL_COLORS[g]||'#888';return `<span class="popup-badge" style="background:${c};color:#fff">${g}</span>`}

function getPopup(id, p) {
  switch(id) {
    case 'eixo': return `<div class="popup-wrap">
      <div class="popup-title">${p.Desc_||'BR-259/ES'}</div><hr class="popup-hr">
      ${row('Tipo',p.Layer)}${row('Extensão',p.Comp?p.Comp.toFixed(2)+' km':null)}
      ${row('Fonte',p.Fonte)}${row('SNV',p.Obs)}</div>`;
    case 'municipios': return `<div class="popup-wrap">
      <div class="popup-title">${p.NM_MUN} — ${p.SIGLA_UF}</div><hr class="popup-hr">
      ${row('Área',p.AREA_KM2?p.AREA_KM2.toFixed(1)+' km²':null)}${row('Código IBGE',p.CD_MUN)}</div>`;
    case 'potencial':case 'potencial_rev':case 'potencial_rev02': return `<div class="popup-wrap">
      <div class="popup-title">Potencial Espeleológico</div><hr class="popup-hr">
      <div class="popup-row"><span class="popup-key">Grau</span><span>${potBadge(p.GRAU_DE_PO)}</span></div>
      ${row('Área',p.Area_KM?p.Area_KM.toFixed(2)+' km²':null)}
      ${row('Descrição',p.Descricao)}${row('Obs',p.Obs)}</div>`;
    case 'geomorfologia': return `<div class="popup-wrap">
      <div class="popup-title">${p.nm_unidade||'Geomorfologia'}</div><hr class="popup-hr">
      ${row('Domínio',p.nm_dominio)}${row('Região',p.nm_regiao)}${row('Código',p.cd_fcim)}</div>`;
    case 'declividade': return `<div class="popup-wrap">
      <div class="popup-title">Declividade</div><hr class="popup-hr">
      ${row('Classe',p.Classe)}${row('Código gridcode',p.gridcode)}</div>`;
    case 'pedologia': return `<div class="popup-wrap">
      <div class="popup-title">${p.legenda||'Solo'}</div><hr class="popup-hr">
      ${row('Unidade',p.nom_unidad)}${row('Ordem',p.ordem)}${row('Subordem',p.subordem)}
      ${row('Grande grupo',p.grande_gru)}${row('Símbolo',p.cod_simbol)}</div>`;
    case 'mapbiomas': return `<div class="popup-wrap">
      <div class="popup-title">Uso do Solo</div><hr class="popup-hr">
      ${row('Classe',p.Classe)}${row('Área',p.Area?p.Area.toFixed(2)+' km²':null)}
      ${row('Fonte',p.Fonte)}</div>`;
    case 'litologias': return `<div class="popup-wrap">
      <div class="popup-title">${p.nome_unida||p.sigla_unid}</div><hr class="popup-hr">
      ${row('Sigla',p.sigla_unid)}${row('Hierarquia',p.hierarquia)}
      ${row('Eon/Era',p.eon_idad_m)}${row('Era',p.era_maxima)}</div>`;
    case 'estruturas': return `<div class="popup-wrap">
      <div class="popup-title">${p.ESTRUTURA||'Estrutura Geológica'}</div><hr class="popup-hr">
      ${row('Comprimento',p.Shape_Leng?p.Shape_Leng.toFixed(2)+'°':null)}
      ${row('Fonte',p.Fonte)}</div>`;
    case 'cavidades': return `<div class="popup-wrap">
      <div class="popup-title">▲ ${p.NOME||'Cavidade'}</div><hr class="popup-hr">
      ${row('Município',p.MUNICIPIO)}${row('Estado',p.ESTADO)}
      <div class="popup-row"><span class="popup-key">CANIE</span>
      <span class="popup-val"><span class="popup-badge" style="background:#1A4D8F;color:#fff">${p.NUM_CANIE}</span></span></div>
      ${row('Validação',p.NVL_VALIDA)}${row('Lat',p.LATITUDE)}${row('Lon',p.LONGITUDE)}</div>`;
    case 'morcego': return `<div class="popup-wrap">
      <div class="popup-title">▲ ${p.Name}</div><hr class="popup-hr">
      ${row('Fonte',p.Fonte)}${row('UTM E',p.UTM_E?p.UTM_E.toFixed(0)+' m':null)}
      ${row('UTM N',p.UTM_N?p.UTM_N.toFixed(0)+' m':null)}
      <div style="margin-top:6px;font-size:11px;color:#666;line-height:1.5;">${p.Descricao||''}</div></div>`;
    case 'caminhamento': return `<div class="popup-wrap">
      <div class="popup-title">${p.Nome||'Caminhamento'}</div><hr class="popup-hr">
      ${row('Descrição',p.Descricao)}
      <div class="popup-row"><span class="popup-key">Potencial</span><span>${potBadge(p.Potencial)}</span></div>
      ${row('GPS',p.GPS)}${row('Local',p.Local)}</div>`;
    case 'entrevistas': return `<div class="popup-wrap">
      <div class="popup-title">Entrevista: ${p.Nome||'—'}</div><hr class="popup-hr">
      ${row('Município',p.Municipio)}${row('Descrição',p.Descricao)}
      ${row('UTM E',p.UTM_E?p.UTM_E.toFixed(0)+' m':null)}${row('UTM N',p.UTM_N?p.UTM_N.toFixed(0)+' m':null)}</div>`;
    case 'pontos': return `<div class="popup-wrap">
      <div class="popup-title">Ponto de Controle: ${p.Name||'—'}</div><hr class="popup-hr">
      ${row('Município',p.Municipio)}${row('Descrição',p.Descricao)}
      ${row('UTM E',p.UTM_E?p.UTM_E.toFixed(0)+' m':null)}${row('UTM N',p.UTM_N?p.UTM_N.toFixed(0)+' m':null)}</div>`;
    case 'rodovias': return `<div class="popup-wrap">
      <div class="popup-title">BR-${p.vl_br} · ${p.sg_uf}</div><hr class="popup-hr">
      ${row('Segmento',p.vl_km_inic!=null?p.vl_km_inic.toFixed(1)+' – '+p.vl_km_fina.toFixed(1)+' km':null)}
      ${row('Tipo',p.nm_tipo_tr)}${row('Extensão',p.vl_extensa?p.vl_extensa.toFixed(2)+' km':null)}</div>`;
    case 'ape': return `<div class="popup-wrap"><div class="popup-title">APE — Área de Prospecção Espeleológica</div>
      <hr class="popup-hr">${row('Descrição',p.Desc_)}${row('Trecho',p.Trecho)}
      ${row('Rodovia',p.Rodovia)}${row('Área',p.Area?p.Area.toFixed(2)+' km²':null)}</div>`;
    case 'faixadominio': return `<div class="popup-wrap"><div class="popup-title">ADA — Faixa de Domínio</div>
      <hr class="popup-hr">${row('Descrição',p.Desc_)}${row('Trecho',p.Trecho)}
      ${row('Rodovia',p.Rodovia)}${row('Área',p.Area?p.Area.toFixed(2)+' km²':null)}</div>`;
    default: return `<div class="popup-wrap"><pre style="font-size:10px;">${JSON.stringify(p,null,1)}</pre></div>`;
  }
}

/* ── ÍCONES ───────────────────────────────────────────────── */
function caveIcon(c='#D4A017') {
  return L.divIcon({
    html:`<svg width="16" height="16" viewBox="0 0 16 16"><polygon points="8,1 15,15 1,15" fill="${c}" stroke="#fff" stroke-width="1.5"/></svg>`,
    className:'', iconAnchor:[8,15], iconSize:[16,16]
  });
}
function dotIcon(c, size=8, border='#fff', borderW=2) {
  return L.divIcon({
    html:`<div style="width:${size}px;height:${size}px;border-radius:50%;background:${c};border:${borderW}px solid ${border};box-shadow:0 1px 3px rgba(0,0,0,.4);"></div>`,
    className:'', iconAnchor:[size/2,size/2]
  });
}
function kmIcon(label, isTerminal=false) {
  if (isTerminal) return L.divIcon({
    html:`<div style="background:#0D2B55;color:#fff;padding:3px 6px;border-radius:4px;font-size:11px;font-weight:800;white-space:nowrap;box-shadow:0 2px 5px rgba(0,0,0,.4);border:2px solid #E8750A;">km ${label}</div>`,
    className:'', iconAnchor:[28,12]
  });
  return dotIcon('#fff',8,'#E0001A',2);
}
function sedeIcon() {
  return L.divIcon({
    html:`<svg width="14" height="14" viewBox="0 0 14 14"><rect x="0" y="6" width="14" height="2" fill="#555"/><rect x="6" y="0" width="2" height="14" fill="#555"/><rect x="2" y="2" width="10" height="10" fill="none" stroke="#555" stroke-width="1.2"/></svg>`,
    className:'', iconAnchor:[7,7]
  });
}

const SEDES = {
  'São Roque do Canaã':[-19.7297,-40.6197], 'Colatina':[-19.5400,-40.6310],
  'Marilândia':[-19.4339,-40.5488], 'Baixo Guandu':[-19.5194,-41.0124],
  'João Neiva':[-19.7549,-40.3939], 'Aimorés':[-19.4966,-41.0741],
  'Itaguaçu':[-19.7999,-40.8586],  'Ibiraçu':[-19.8331,-40.3870],
  'Aracruz':[-19.8185,-40.2741],   'Linhares':[-19.3914,-40.0656],
  'Itueta':[-19.4029,-41.3289],
};

/* ── CONSTRUIR CAMADA LEAFLET ─────────────────────────────── */
function buildLayer(id, geojson, map) {
  if (id === 'km') {
    const group = L.layerGroup();
    geojson.features.forEach(f => {
      const km = parseFloat((f.properties.Km||'').toString().replace(',','.'));
      if (isNaN(km)) return;
      const [lon,lat] = f.geometry.coordinates;
      const isT = km === 0.0 || km >= 106.2;
      const isMj = isT || km % 10 < .5 || km % 10 > 9.5;
      const m = L.marker([lat,lon], {icon: kmIcon(km.toFixed(1), isT)})
        .bindPopup(`<div class="popup-wrap"><b>km ${f.properties.Km}</b><br><small>Lat: ${lat.toFixed(5)}<br>Lon: ${lon.toFixed(5)}</small></div>`);
      if (isMj && !isT) m.bindTooltip(`km ${Math.round(km)}`,{permanent:true,direction:'right',offset:[5,0]});
      group.addLayer(m);
    });
    return group;
  }

  if (id === 'cavidades') {
    return L.geoJSON(geojson, {
      pointToLayer:(f,ll) => L.marker(ll,{icon:caveIcon('#D4A017'),zIndexOffset:1000}),
      onEachFeature:(f,l) => {
        l.bindPopup(getPopup(id,f.properties));
        l.bindTooltip(f.properties.NOME,{direction:'top',offset:[0,-18]});
      }
    });
  }

  if (id === 'morcego') {
    return L.geoJSON(geojson, {
      pointToLayer:(f,ll) => L.marker(ll,{icon:caveIcon('#FF8C00'),zIndexOffset:1000}),
      onEachFeature:(f,l) => {
        l.bindPopup(getPopup(id,f.properties));
        l.bindTooltip(f.properties.Name||'Gruta do Morcego',{direction:'top',offset:[0,-18]});
      }
    });
  }

  if (id === 'entrevistas') {
    return L.geoJSON(geojson, {
      pointToLayer:(f,ll) => L.marker(ll,{icon:dotIcon('#7B68EE',10,'#fff'),zIndexOffset:800}),
      onEachFeature:(f,l) => l.bindPopup(getPopup(id,f.properties))
    });
  }

  if (id === 'pontos') {
    return L.geoJSON(geojson, {
      pointToLayer:(f,ll) => L.marker(ll,{icon:dotIcon('#FFD700',10,'#333'),zIndexOffset:800}),
      onEachFeature:(f,l) => l.bindPopup(getPopup(id,f.properties))
    });
  }

  if (id === 'municipios') {
    const group = L.layerGroup();
    const geo = L.geoJSON(geojson, {
      style: () => ({color:'#555',weight:.8,dashArray:'4,3',fill:false,opacity:.7}),
      onEachFeature:(f,l) => {
        l.bindPopup(getPopup(id,f.properties));
        try {
          const c = l.getBounds().getCenter();
          group.addLayer(L.marker(c,{icon:L.divIcon({
            html:`<div style="font-size:10px;font-weight:700;color:#333;white-space:nowrap;text-shadow:0 0 3px #fff,0 0 3px #fff">${f.properties.NM_MUN}</div>`,
            className:'',iconAnchor:[0,0]
          }),interactive:false}));
        } catch(_) {}
      }
    });
    group.addLayer(geo);
    geojson.features.forEach(f => {
      const nm = f.properties.NM_MUN;
      const coord = SEDES[nm];
      if (coord) group.addLayer(L.marker(coord,{icon:sedeIcon()}).bindTooltip(nm,{direction:'top',offset:[0,-8]}));
    });
    return group;
  }

  // Generic GeoJSON layer
  return L.geoJSON(geojson, {
    style: feat => getStyle(id, feat),
    pointToLayer: (f,ll) => L.circleMarker(ll,{radius:5,...getStyle(id,f)}),
    onEachFeature:(f,l) => {
      const popup = getPopup(id,f.properties);
      if (popup) l.bindPopup(popup);
      // tooltip for classification layers
      const ttl = f.properties.nm_unidade || f.properties.Classe ||
                  f.properties.GRAU_DE_PO || f.properties.legenda ||
                  f.properties.nome_unida || f.properties.ESTRUTURA || null;
      if (ttl) l.bindTooltip(ttl,{sticky:true,direction:'top'});
    }
  });
}

/* ── CONSTRUIR LEGENDA HTML ───────────────────────────────── */
function buildLegendHTML(id) {
  function swatch(c,label) {
    return `<div class="leg"><div class="leg-sym"><div class="leg-swatch" style="background:${c}"></div></div>${label}</div>`;
  }
  function line(c,label,dash='') {
    return `<div class="leg"><div class="leg-sym"><div style="width:26px;height:3px;background:${c};border-radius:2px;${dash}"></div></div>${label}</div>`;
  }
  switch(id) {
    case 'potencial': case 'potencial_rev': case 'potencial_rev02':
      return POTENTIAL_LEGEND.map(e=>swatch(e.c,e.l)).join('');
    case 'declividade':
      return SLOPE_LEGEND.map(e=>swatch(e.c,e.l)).join('');
    case 'geomorfologia':
      return Object.entries(GEOMORPH_COLORS).map(([k,v])=>swatch(v,k)).join('');
    case 'pedologia':
      return Object.entries(PEDOLOGIA_COLORS).map(([k,v])=>swatch(v,k)).join('');
    case 'mapbiomas':
      return Object.entries(MAPBIOMAS_COLORS).filter(([k])=>k!=='-').map(([k,v])=>swatch(v,k)).join('');
    case 'litologias':
      return `<em style="font-size:10px;color:#888">Cores por tipo de rocha — clique para detalhes</em>`;
    case 'estruturas':
      return Object.entries(ESTRUTURA_COLORS).map(([k,v])=>line(v,k)).join('');
    default: return '';
  }
}

/* ── CONSTRUIR LEGENDA FIXA (elementos comuns) ────────────── */
function commonLegend() {
  return `
    <div class="leg"><div class="leg-sym"><svg width="16" height="16" viewBox="0 0 16 16"><polygon points="8,1 15,15 1,15" fill="#D4A017" stroke="#fff" stroke-width="1.5"/></svg></div>Cavidades naturais</div>
    <div class="leg"><div class="leg-sym"><svg width="16" height="16" viewBox="0 0 16 16"><polygon points="8,1 15,15 1,15" fill="#FF8C00" stroke="#fff" stroke-width="1.5"/></svg></div>Gruta do Morcego</div>
    <div class="leg"><div class="leg-sym"><div style="width:22px;height:3.5px;background:#E0001A;border-radius:2px"></div></div>BR-259/ES</div>
    <div class="leg"><div class="leg-sym"><div style="width:22px;height:2px;background:#CC2200;border-top:2px dashed #CC2200;"></div></div>Área de Estudo 10 km</div>
    <div class="leg"><div class="leg-sym"><div style="width:22px;height:2px;background:#0050AA;border-top:2px dashed #0050AA;"></div></div>APE — 250 m</div>
    <div class="leg"><div class="leg-sym"><div style="width:10px;height:10px;border-radius:50%;border:2px solid #0D2B55;border-color:#0D2B55;box-shadow:0 0 0 2px #E8750A;"></div></div>km Inicial/Final</div>
    <div class="leg"><div class="leg-sym"><div class="leg-swatch" style="background:#9ECAE1;border:1px solid #4A90D9;"></div></div>Massa d'água</div>`;
}

/* ── INICIALIZAÇÃO PRINCIPAL ──────────────────────────────── */
function initMapa(cfg) {
  // 1. DOM
  document.getElementById('app').innerHTML = `
    <div id="loading"><div class="spinner"></div><span>Carregando dados…</span></div>
    <header class="hdr">
      <a class="hdr-back" href="index.html">← Dashboard</a>
      <div class="hdr-title">
        <h1>Mapa ${cfg.numero} — ${cfg.titulo}</h1>
        <p>BR-259/ES · Prospecção Espeleológica · DNIT / PROSUL · ${cfg.data||'Abril 2026'}</p>
      </div>
      <span class="hdr-badge">DNIT</span>
      <span style="font-size:11px;opacity:.6;color:#fff">${cfg.escala||'—'}</span>
      <button class="hdr-btn" id="sat-btn" onclick="toggleBasemap()">🛰 Satélite</button>
      ${cfg.pdfFile?`<a class="hdr-btn hdr-pdf" href="${cfg.pdfFile}" target="_blank">📄 PDF</a>`:''}
    </header>
    <div class="body" id="body">
      <div id="map"></div>
      <div id="coords-bar">—</div>
      <button class="sb-toggle" id="sb-toggle" onclick="toggleSidebar()">◀</button>
      <aside class="sidebar" id="sidebar">
        <div class="sb-head">Legenda</div>
        <div class="sb-sec" id="sb-legend-main"></div>
        <div class="sb-sec">
          <div class="sb-sec-title">Elementos Comuns</div>
          <div>${commonLegend()}</div>
        </div>
        <div class="sb-head" style="margin-top:2px">Camadas</div>
        <div class="sb-sec" id="sb-layers"></div>
        <div class="sb-head" style="margin-top:2px">Identificação</div>
        <div class="sb-sec" style="flex:1">
          <div class="tb-tema">MAPA ${cfg.numero.toUpperCase()}</div>
          <div style="text-align:center;font-size:11px;font-weight:700;color:#1A4D8F;margin-bottom:5px">${cfg.titulo}</div>
          <hr class="tb-sep">
          <div class="tb-row"><span class="tb-key">Estudo</span><span>Prospecção Espeleológica BR-259/ES</span></div>
          <div class="tb-row"><span class="tb-key">Folha</span><span>${cfg.folha||'01'}</span></div>
          <div class="tb-row"><span class="tb-key">Revisão</span><span>${cfg.revisao||'00'}</span></div>
          <div class="tb-row"><span class="tb-key">Data</span><span>${cfg.data||'Abril 2026'}</span></div>
          <div class="tb-row"><span class="tb-key">Escala ref.</span><span>${cfg.escala||'—'}</span></div>
          <div class="tb-row"><span class="tb-key">Responsável</span><span>M.P.R.</span></div>
          <hr class="tb-sep">
          <div class="tb-src">IBGE · DSG · DNIT · ANAC · ANA · IEMA · ICMBio/CECAV/CANIE · MapBiomas 2023 · PROSUL 2026</div>
          <div style="font-size:10px;color:#6B7A8D;margin-top:5px">SIRGAS 2000 / UTM Fuso 24S</div>
        </div>
      </aside>
    </div>`;

  // 2. Leaflet map
  const view = cfg.view || [-19.62,-40.71,10];
  const map = L.map('map',{zoomControl:true}).setView([view[0],view[1]],view[2]);

  const osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    {attribution:'© OpenStreetMap',maxZoom:19}).addTo(map);
  const sat = L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    {attribution:'© Esri',maxZoom:19});

  window.toggleBasemap = () => {
    const btn = document.getElementById('sat-btn');
    if (map.hasLayer(osm)) { osm.remove(); sat.addTo(map).bringToBack(); btn.textContent='🗺 OSM'; }
    else { sat.remove(); osm.addTo(map).bringToBack(); btn.textContent='🛰 Satélite'; }
  };

  L.control.scale({imperial:false,metric:true,position:'bottomright'}).addTo(map);
  map.on('mousemove', e => {
    document.getElementById('coords-bar').textContent =
      `Lat: ${e.latlng.lat.toFixed(5)}  Lon: ${e.latlng.lng.toFixed(5)}`;
  });

  // 3. Sidebar toggle
  window.toggleSidebar = () => {
    const sb = document.getElementById('sidebar');
    const btn = document.getElementById('sb-toggle');
    sb.classList.toggle('collapsed');
    const c = sb.classList.contains('collapsed');
    btn.textContent = c ? '▶' : '◀';
    btn.classList.toggle('c',c);
    btn.style.right = c ? '0' : '270px';
    setTimeout(() => map.invalidateSize(), 230);
  };

  // 4. Build legend for main thematic layer
  const mainId = cfg.mainLayer;
  if (mainId) {
    const html = buildLegendHTML(mainId);
    if (html) {
      document.getElementById('sb-legend-main').innerHTML =
        `<div class="sb-sec-title">${LAYER_DEFS[mainId]?.label||mainId}</div>${html}`;
    } else {
      document.getElementById('sb-legend-main').style.display='none';
    }
  } else {
    document.getElementById('sb-legend-main').style.display='none';
  }

  // 5. Load layers
  const loadedLayers = {};
  const layerList = document.getElementById('sb-layers');

  async function loadAll() {
    for (const lcfg of cfg.layers) {
      const def = LAYER_DEFS[lcfg.id];
      if (!def) continue;
      // Build checkbox
      const item = document.createElement('label');
      item.className='lyr-item';
      item.innerHTML=`<input type="checkbox" class="lyr-chk" id="chk-${lcfg.id}" ${lcfg.on?'checked':''}/>
        <span class="lyr-lbl">${def.label}</span>`;
      layerList.prepend(item);

      try {
        const r = await fetch(def.url);
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        const gj = await r.json();
        const layer = buildLayer(lcfg.id, gj, map);
        loadedLayers[lcfg.id] = layer;
        if (lcfg.on) layer.addTo(map);

        item.querySelector('input').addEventListener('change', e => {
          if (e.target.checked) layer.addTo(map); else layer.remove();
        });
      } catch(e) {
        console.warn(`Erro ao carregar ${def.url}:`, e);
        item.style.opacity='.4';
      }
    }

    document.getElementById('loading').style.display='none';

    // Auto-fit
    if (!cfg.view) {
      const buf = loadedLayers['buffer10'] || loadedLayers['ape'] || loadedLayers['potencial_rev'];
      if (buf) {
        try { map.fitBounds((buf.getLayers ? buf.getLayers() : [buf])[0]?.getBounds?.() || buf.getBounds(), {padding:[20,20]}); }
        catch(_) { map.fitBounds(loadedLayers['eixo']?.getBounds?.() || [[-19.84,-41.15],[-19.40,-40.27]]); }
      }
    }
  }

  loadAll();
}
