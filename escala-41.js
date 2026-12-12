// Escala da 41ª geração — SAMU 192 Sergipe
// Para corrigir a escala, edite este arquivo. Cada linha de "plantoes" é uma semana (segunda a domingo).
// Ordem das colunas: Seg, Ter, Qua, Qui (padrão) · Sex (noturno) · Sáb diurno, Sáb noturno · Dom diurno, Dom padrão.
// null = sem plantão definido.
window.ESCALA = {
  geracao: "41ª Geração",
  inicio: "2027-01-11", // segunda-feira da semana 1
  // Nomes da equipe: preencha quando tiver, ex.: D1: { Medicina: "Fulana", Enfermagem: "...", Extra: "..." }
  equipe: {
    D1: {}, D2: {}, D3: {}, D4: {}, D5: {}, D6: {}, D7: {}
  },
  // Endereço e localização de cada base (usados em "Detalhes do plantão")
  locais: {
    HUSE:     { endereco: "Av. Conselheiro João E. M. Porto, 210, Capucho, Aracaju, SE, 49081-020", maps: "https://maps.app.goo.gl/vgtJPeNa2RXGiDHw7", lat: -10.912937, lng: -37.090688 },
    UNIT:     { endereco: "Av. Dr. José Tomaz D'Avila Nabuco, 9995, Farolândia, Aracaju, SE, 49030-270", maps: "https://maps.app.goo.gl/LYSPdPwamKd9Cbdf9", lat: -10.969563, lng: -37.061188 },
    Siqueira: { endereco: "R. Porto Alegre, Siqueira Campos, Aracaju, SE, 49075-490", maps: "https://maps.app.goo.gl/KBiTc3hj3LFGtoNW7", lat: -10.915437, lng: -37.071938 }
  },
  // Em qual base cada ofício fica em cada semana
  bases: [
    {"HUSE": "Medicina", "Siqueira": "Enfermagem", "UNIT": "Extra"},
    {"HUSE": "Enfermagem", "Siqueira": "Extra", "UNIT": "Medicina"},
    {"HUSE": "Enfermagem", "Siqueira": "Medicina", "UNIT": "Extra"},
    {"HUSE": "Medicina", "Siqueira": "Enfermagem", "UNIT": "Extra"},
    {"HUSE": "Extra", "Siqueira": "Enfermagem", "UNIT": "Medicina"},
    {"HUSE": "Enfermagem", "Siqueira": "Extra", "UNIT": "Medicina"},
    {"HUSE": "Medicina", "Siqueira": "Extra", "UNIT": "Enfermagem"},
    {"HUSE": "Extra", "Siqueira": "Medicina", "UNIT": "Enfermagem"},
    {"HUSE": "Enfermagem", "Siqueira": "Medicina", "UNIT": "Extra"},
    {"HUSE": "Medicina", "Siqueira": "Enfermagem", "UNIT": "Extra"},
    {"HUSE": "Enfermagem", "Siqueira": "Extra", "UNIT": "Medicina"},
    {"HUSE": "Enfermagem", "Siqueira": "Medicina", "UNIT": "Extra"},
    {"HUSE": "Extra", "Siqueira": "Medicina", "UNIT": "Enfermagem"},
    {"HUSE": "Extra", "Siqueira": "Enfermagem", "UNIT": "Medicina"},
    {"HUSE": "Enfermagem", "Siqueira": "Medicina", "UNIT": "Extra"},
    {"HUSE": "Medicina", "Siqueira": "Enfermagem", "UNIT": "Extra"},
    {"HUSE": "Enfermagem", "Siqueira": "Extra", "UNIT": "Medicina"},
    {"HUSE": "Enfermagem", "Siqueira": "Medicina", "UNIT": "Extra"},
    {"HUSE": "Medicina", "Siqueira": "Enfermagem", "UNIT": "Extra"},
    {"HUSE": "Enfermagem", "Siqueira": "Extra", "UNIT": "Medicina"},
    {"HUSE": "Enfermagem", "Siqueira": "Medicina", "UNIT": "Extra"},
    {"HUSE": "Medicina", "Siqueira": "Extra", "UNIT": "Enfermagem"},
    {"HUSE": "Extra", "Siqueira": "Medicina", "UNIT": "Enfermagem"},
    {"HUSE": "Enfermagem", "Siqueira": "Medicina", "UNIT": "Extra"},
    {"HUSE": "Medicina", "Siqueira": "Enfermagem", "UNIT": "Extra"},
    {"HUSE": "Enfermagem", "Siqueira": "Extra", "UNIT": "Medicina"},
    {"HUSE": "Extra", "Siqueira": "Medicina", "UNIT": "Enfermagem"},
    {"HUSE": "Medicina", "Siqueira": "Enfermagem", "UNIT": "Extra"},
    {"HUSE": "Enfermagem", "Siqueira": "Extra", "UNIT": "Medicina"}
  ],
  plantoes: [
    ["D5", "D6", "D7", "D1", "D2", "D5", "D3", "D7", "D4"],
    ["D6", "D7", "D1", "D2", "D3", "D6", "D4", "D1", "D5"],
    ["D7", "D1", "D2", "D3", "D4", "D7", "D5", "D2", "D6"],
    ["D1", "D2", "D3", "D4", "D5", "D1", "D6", "D3", "D7"],
    ["D2", "D3", "D4", "D5", "D6", "D2", "D7", "D4", "D1"],
    ["D3", "D4", "D5", "D6", "D7", "D3", "D1", "D5", "D2"],
    ["D4", "D5", "D6", "D7", "D1", "D4", "D2", "D6", "D3"],
    ["D5", "D6", "D7", "D1", "D2", "D5", "D3", "D7", "D4"],
    ["D6", "D7", "D1", "D2", "D3", "D6", "D4", "D1", "D5"],
    ["D7", "D1", "D2", "D3", "D4", "D7", "D5", "D2", "D6"],
    ["D1", "D2", "D3", "D4", "D5", "D1", "D6", "D3", "D7"],
    ["D2", "D3", "D4", "D5", "D6", "D2", "D7", "D4", "D1"],
    ["D3", "D4", "D5", "D6", "D7", "D3", "D1", "D5", "D2"],
    ["D4", "D5", "D6", "D7", "D1", "D4", "D2", "D6", "D3"],
    ["D5", "D6", "D7", "D1", "D2", "D5", "D3", "D7", "D4"],
    ["D6", "D7", "D1", "D2", "D3", "D6", "D4", "D1", "D5"],
    ["D7", "D1", "D2", "D3", "D4", "D7", "D5", "D2", "D6"],
    ["D1", "D2", "D3", "D4", "D5", "D1", "D6", "D3", "D7"],
    ["D2", "D3", "D4", "D5", "D6", "D2", "D7", "D4", "D1"],
    ["D3", "D4", "D5", "D6", "D7", "D3", "D1", "D5", "D2"],
    ["D4", "D5", "D6", "D7", "D1", "D4", "D2", "D6", "D3"],
    ["D5", "D6", "D7", "D1", "D2", "D5", "D3", "D7", "D4"],
    ["D6", "D7", "D1", "D2", "D3", "D6", "D4", "D1", "D5"],
    ["D7", "D1", "D2", "D3", "D4", "D7", "D5", "D2", "D6"],
    ["D1", "D2", "D3", "D4", "D5", "D1", "D6", "D3", "D7"],
    ["D2", "D3", "D4", "D5", "D6", "D2", "D7", "D4", "D1"],
    ["D3", "D4", "D5", "D6", "D7", "D3", "D1", "D5", "D2"],
    ["D4", "D5", "D6", "D7", "D1", "D4", "D2", "D6", "D3"],
    ["D5", "D6", "D7", "D1", "D2", "D5", "D3", null, null]
  ]
};
