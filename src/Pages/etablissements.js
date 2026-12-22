// Données internes des établissements partenaires, classées par continent.
export const etablissements = [
  // Afrique
  { id: 1, nom: "Université Mohammed V de Rabat", pays: "Maroc", ville: "Rabat", continent: "Afrique", statut: "Public", domaine: "Pluridisciplinaire", frais: "À consulter" },
  { id: 2, nom: "Université Internationale de Rabat", pays: "Maroc", ville: "Rabat", continent: "Afrique", statut: "Privé", domaine: "Pluridisciplinaire", frais: "À consulter" },
  { id: 3, nom: "University of Cape Town", pays: "Afrique du Sud", ville: "Le Cap", continent: "Afrique", statut: "Public", domaine: "Pluridisciplinaire", frais: "À consulter" },
  { id: 4, nom: "IIE MSA", pays: "Afrique du Sud", ville: "Midrand", continent: "Afrique", statut: "Privé", domaine: "Pluridisciplinaire", frais: "À consulter" },
  { id: 5, nom: "Université Cheikh Anta Diop", pays: "Sénégal", ville: "Dakar", continent: "Afrique", statut: "Public", domaine: "Pluridisciplinaire", frais: "À consulter" },
  { id: 6, nom: "Université Amadou Hampâté Bâ", pays: "Sénégal", ville: "Dakar", continent: "Afrique", statut: "Privé", domaine: "Pluridisciplinaire", frais: "À consulter" },

  // Europe
  { id: 7, nom: "Sorbonne Université", pays: "France", ville: "Paris", continent: "Europe", statut: "Public", domaine: "Pluridisciplinaire", frais: "À consulter" },
  { id: 8, nom: "Université Catholique de Lille", pays: "France", ville: "Lille", continent: "Europe", statut: "Privé", domaine: "Pluridisciplinaire", frais: "À consulter" },
  { id: 9, nom: "Université de Genève", pays: "Suisse", ville: "Genève", continent: "Europe", statut: "Public", domaine: "Pluridisciplinaire", frais: "À consulter" },
  { id: 10, nom: "École Hôtelière de Lausanne", pays: "Suisse", ville: "Lausanne", continent: "Europe", statut: "Privé", domaine: "Hôtellerie et management", frais: "À consulter" },
  { id: 11, nom: "Technische Universität Berlin", pays: "Allemagne", ville: "Berlin", continent: "Europe", statut: "Public", domaine: "Ingénierie", frais: "À consulter" },
  { id: 12, nom: "Constructor University", pays: "Allemagne", ville: "Brême", continent: "Europe", statut: "Privé", domaine: "Pluridisciplinaire", frais: "À consulter" },

  // Amérique
  { id: 13, nom: "University of California, Berkeley", pays: "États-Unis", ville: "Berkeley", continent: "Amérique", statut: "Public", domaine: "Pluridisciplinaire", frais: "À consulter" },
  { id: 14, nom: "Harvard University", pays: "États-Unis", ville: "Cambridge", continent: "Amérique", statut: "Privé", domaine: "Pluridisciplinaire", frais: "À consulter" },
  { id: 15, nom: "University of Toronto", pays: "Canada", ville: "Toronto", continent: "Amérique", statut: "Public", domaine: "Pluridisciplinaire", frais: "À consulter" },
  { id: 16, nom: "University Canada West", pays: "Canada", ville: "Vancouver", continent: "Amérique", statut: "Privé", domaine: "Gestion et commerce", frais: "À consulter" },
  { id: 17, nom: "Universidad de Buenos Aires", pays: "Argentine", ville: "Buenos Aires", continent: "Amérique", statut: "Public", domaine: "Pluridisciplinaire", frais: "À consulter" },
  { id: 18, nom: "Universidad Austral", pays: "Argentine", ville: "Pilar", continent: "Amérique", statut: "Privé", domaine: "Pluridisciplinaire", frais: "À consulter" },

  // Asie
  { id: 19, nom: "Peking University", pays: "Chine", ville: "Pékin", continent: "Asie", statut: "Public", domaine: "Pluridisciplinaire", frais: "À consulter" },
  { id: 20, nom: "Xi'an Jiaotong-Liverpool University", pays: "Chine", ville: "Suzhou", continent: "Asie", statut: "Privé", domaine: "Pluridisciplinaire", frais: "À consulter" },
  { id: 21, nom: "The University of Tokyo", pays: "Japon", ville: "Tokyo", continent: "Asie", statut: "Public", domaine: "Pluridisciplinaire", frais: "À consulter" },
  { id: 22, nom: "Waseda University", pays: "Japon", ville: "Tokyo", continent: "Asie", statut: "Privé", domaine: "Pluridisciplinaire", frais: "À consulter" },
  { id: 23, nom: "Universiti Malaya", pays: "Malaisie", ville: "Kuala Lumpur", continent: "Asie", statut: "Public", domaine: "Pluridisciplinaire", frais: "À consulter" },
  { id: 24, nom: "Taylor's University", pays: "Malaisie", ville: "Subang Jaya", continent: "Asie", statut: "Privé", domaine: "Pluridisciplinaire", frais: "À consulter" },

  // Océanie
  { id: 25, nom: "The University of Melbourne", pays: "Australie", ville: "Melbourne", continent: "Océanie", statut: "Public", domaine: "Pluridisciplinaire", frais: "À consulter" },
  { id: 26, nom: "Bond University", pays: "Australie", ville: "Gold Coast", continent: "Océanie", statut: "Privé", domaine: "Pluridisciplinaire", frais: "À consulter" },
];

// true = confirmé, false = absence explicitement confirmée, null = information à vérifier.
const servicesParEtablissement = {
  1: { bibliotheque: true, logement: null, restaurant: null, sport: true, source: "https://www.um5.ac.ma/um5/sites/default/files/Campus-Tamesna.pdf" },
  2: { bibliotheque: true, logement: true, restaurant: true, sport: true, source: "https://www.uir.ac.ma/fr/page/enseignement" },
  3: { bibliotheque: true, logement: true, restaurant: true, sport: true, source: "https://www.uct.ac.za/campus-life/housing" },
  4: { bibliotheque: true, logement: true, restaurant: null, sport: null, source: "https://www.iiemsa.co.za/media/xyjmhz5z/iie-msa-campus-living-e-brochure.pdf" },
  5: { bibliotheque: true, logement: true, restaurant: true, sport: true, source: "https://www.ucad.sn/node/175" },
  6: { bibliotheque: true, logement: null, restaurant: true, sport: null, source: "https://univ.uahb.sn/uahb-en-chiffres/" },
  7: { bibliotheque: true, logement: true, restaurant: true, sport: true, source: "https://international-welcome-desk.sorbonne-universite.fr/fr/vivre-sorbonne-universite/vivre-pleinement-ma-mobilite-sur-les-campus/vie-de-campus/" },
  8: { bibliotheque: true, logement: true, restaurant: true, sport: true, source: "https://www.univ-catholille.fr/campus-sites/enseignement/" },
  9: { bibliotheque: true, logement: true, restaurant: true, sport: true, source: "https://www.unige.ch/exchange/incoming/pourquoi-venir-lunige/etudiants/mobilite-europe-etudiants-semp/sur-place/aspects-pratiques/unige" },
  10: { bibliotheque: true, logement: true, restaurant: true, sport: true, source: "https://www.ehl.edu/fr/nos-campus/campus-lausanne" },
  11: { bibliotheque: true, logement: null, restaurant: true, sport: null, source: "https://www.tu.berlin/en/studying/university-life/campus-map" },
  12: { bibliotheque: true, logement: true, restaurant: true, sport: true, source: "https://constructor.university/student-life/accommodation" },
  13: { bibliotheque: true, logement: true, restaurant: true, sport: true, source: "https://uhs.berkeley.edu/sites/default/files/campus_microwave_map.pdf" },
  14: { bibliotheque: true, logement: true, restaurant: true, sport: true, source: "https://www.hio.harvard.edu/life-community/campus-resources" },
  15: { bibliotheque: true, logement: true, restaurant: true, sport: true, source: "https://www.studentlife.utoronto.ca/wp-content/uploads/Student-Housing-Brochure.pdf" },
  16: { bibliotheque: true, logement: false, restaurant: null, sport: null, source: "https://www.ucanwest.ca/admissions/faqs" },
  17: { bibliotheque: true, logement: false, restaurant: true, sport: true, source: "https://uba.ar/comunidaduba" },
  18: { bibliotheque: true, logement: true, restaurant: true, sport: true, source: "https://www.austral.edu.ar/comunicacion/alumnos-de-grado/" },
  19: { bibliotheque: null, logement: true, restaurant: true, sport: null, source: "https://english.pku.edu.cn/detail/12062.html" },
  20: { bibliotheque: true, logement: true, restaurant: true, sport: true, source: "https://www.xjtlu.edu.cn/en/campus-life/sports-and-activities" },
  21: { bibliotheque: true, logement: true, restaurant: true, sport: true, source: "https://www.c.u-tokyo.ac.jp/eng_site/campuslife/facilities/" },
  22: { bibliotheque: true, logement: true, restaurant: true, sport: true, source: "https://www.waseda.jp/fsci/en/about/facilities/" },
  23: { bibliotheque: true, logement: true, restaurant: true, sport: true, source: "https://www.um.edu.my/food-court-amp-catering-services" },
  24: { bibliotheque: true, logement: true, restaurant: true, sport: true, source: "https://university.taylors.edu.my/en/student-life/campus-facilities.html" },
  25: { bibliotheque: true, logement: true, restaurant: true, sport: true, source: "https://study.unimelb.edu.au/student-life" },
  26: { bibliotheque: true, logement: true, restaurant: true, sport: true, source: "https://bond.edu.au/accommodation/living-on-campus/services-and-facilities" },
};

etablissements.forEach((etablissement) => {
  etablissement.services = servicesParEtablissement[etablissement.id];
});

export const servicesCampus = [
  { id: "bibliotheque", nom: "Bibliothèques", icone: "📚" },
  { id: "logement", nom: "Logements", icone: "🏠" },
  { id: "restaurant", nom: "Restaurants", icone: "🍽️" },
  { id: "sport", nom: "Espaces sportifs", icone: "⚽" },
];

export const pays = [
  { id: 1, drapeau: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2060%2040%22%3E%3Crect%20width%3D%2260%22%20height%3D%2240%22%20fill%3D%22%23c1272d%22%2F%3E%3Cpath%20d%3D%22m30%2010%202.7%208.2h8.6l-7%205.1%202.7%208.2-7-5.1-7%205.1%202.7-8.2-7-5.1h8.6z%22%20fill%3D%22none%22%20stroke%3D%22%23006233%22%20stroke-width%3D%221.8%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E%0A", nom: "Maroc", continent: "Afrique" },
  { id: 2, drapeau: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2060%2040%22%3E%3Crect%20width%3D%2260%22%20height%3D%2240%22%20fill%3D%22%23fff%22%2F%3E%3Cpath%20d%3D%22M0%200h60v14L28%2020%200%205z%22%20fill%3D%22%23de3831%22%2F%3E%3Cpath%20d%3D%22M0%2040h60V26L28%2020%200%2035z%22%20fill%3D%22%23002395%22%2F%3E%3Cpath%20d%3D%22M0%203%2031%2020%200%2037%22%20fill%3D%22none%22%20stroke%3D%22%23ffb612%22%20stroke-width%3D%2213%22%2F%3E%3Cpath%20d%3D%22M0%203%2031%2020%200%2037%22%20fill%3D%22none%22%20stroke%3D%22%23000%22%20stroke-width%3D%228%22%2F%3E%3Cpath%20d%3D%22M0%208%2027%2020%2060%202v8L37%2020%2060%2030v8L27%2020%200%2032%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%2213%22%2F%3E%3Cpath%20d%3D%22M0%2011%2025%2020%2060%201v8L35%2020%2060%2031v8L25%2020%200%2029%22%20fill%3D%22none%22%20stroke%3D%22%23007a4d%22%20stroke-width%3D%228%22%2F%3E%3C%2Fsvg%3E%0A", nom: "Afrique du Sud", continent: "Afrique" },
  { id: 3, drapeau: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2060%2040%22%3E%3Cpath%20fill%3D%22%2300853f%22%20d%3D%22M0%200h20v40H0z%22%2F%3E%3Cpath%20fill%3D%22%23fdef42%22%20d%3D%22M20%200h20v40H20z%22%2F%3E%3Cpath%20fill%3D%22%23e31b23%22%20d%3D%22M40%200h20v40H40z%22%2F%3E%3Cpath%20fill%3D%22%2300853f%22%20d%3D%22m30%2013%201.7%205.1h5.4l-4.4%203.2%201.7%205.1-4.4-3.2-4.4%203.2%201.7-5.1-4.4-3.2h5.4z%22%2F%3E%3C%2Fsvg%3E%0A", nom: "Sénégal", continent: "Afrique" },
  { id: 4, drapeau: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2060%2040%22%3E%3Cpath%20fill%3D%22%23002395%22%20d%3D%22M0%200h20v40H0z%22%2F%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22M20%200h20v40H20z%22%2F%3E%3Cpath%20fill%3D%22%23ed2939%22%20d%3D%22M40%200h20v40H40z%22%2F%3E%3C%2Fsvg%3E%0A", nom: "France", continent: "Europe" },
  { id: 5, drapeau: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2040%2040%22%3E%3Crect%20width%3D%2240%22%20height%3D%2240%22%20rx%3D%222%22%20fill%3D%22%23d52b1e%22%2F%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22M16%207h8v9h9v8h-9v9h-8v-9H7v-8h9z%22%2F%3E%3C%2Fsvg%3E%0A", nom: "Suisse", continent: "Europe" },
  { id: 6, drapeau: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2060%2040%22%3E%3Cpath%20fill%3D%22%23000%22%20d%3D%22M0%200h60v13.33H0z%22%2F%3E%3Cpath%20fill%3D%22%23d00%22%20d%3D%22M0%2013.33h60v13.34H0z%22%2F%3E%3Cpath%20fill%3D%22%23ffce00%22%20d%3D%22M0%2026.67h60V40H0z%22%2F%3E%3C%2Fsvg%3E%0A", nom: "Allemagne", continent: "Europe" },
  { id: 7, drapeau: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2060%2040%22%3E%3Cpath%20fill%3D%22%23b22234%22%20d%3D%22M0%200h60v40H0z%22%2F%3E%3Cpath%20stroke%3D%22%23fff%22%20stroke-width%3D%223.08%22%20d%3D%22M0%204.62h60M0%2010.77h60M0%2016.92h60M0%2023.08h60M0%2029.23h60M0%2035.38h60%22%2F%3E%3Cpath%20fill%3D%22%233c3b6e%22%20d%3D%22M0%200h27v21.5H0z%22%2F%3E%3Cg%20fill%3D%22%23fff%22%3E%3Ccircle%20cx%3D%224%22%20cy%3D%224%22%20r%3D%221%22%2F%3E%3Ccircle%20cx%3D%2210%22%20cy%3D%224%22%20r%3D%221%22%2F%3E%3Ccircle%20cx%3D%2216%22%20cy%3D%224%22%20r%3D%221%22%2F%3E%3Ccircle%20cx%3D%2222%22%20cy%3D%224%22%20r%3D%221%22%2F%3E%3Ccircle%20cx%3D%227%22%20cy%3D%228%22%20r%3D%221%22%2F%3E%3Ccircle%20cx%3D%2213%22%20cy%3D%228%22%20r%3D%221%22%2F%3E%3Ccircle%20cx%3D%2219%22%20cy%3D%228%22%20r%3D%221%22%2F%3E%3Ccircle%20cx%3D%224%22%20cy%3D%2212%22%20r%3D%221%22%2F%3E%3Ccircle%20cx%3D%2210%22%20cy%3D%2212%22%20r%3D%221%22%2F%3E%3Ccircle%20cx%3D%2216%22%20cy%3D%2212%22%20r%3D%221%22%2F%3E%3Ccircle%20cx%3D%2222%22%20cy%3D%2212%22%20r%3D%221%22%2F%3E%3Ccircle%20cx%3D%227%22%20cy%3D%2216%22%20r%3D%221%22%2F%3E%3Ccircle%20cx%3D%2213%22%20cy%3D%2216%22%20r%3D%221%22%2F%3E%3Ccircle%20cx%3D%2219%22%20cy%3D%2216%22%20r%3D%221%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E%0A", nom: "États-Unis", continent: "Amérique" },
  { id: 8, drapeau: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2060%2040%22%3E%3Cpath%20fill%3D%22%23d80621%22%20d%3D%22M0%200h15v40H0zM45%200h15v40H45z%22%2F%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22M15%200h30v40H15z%22%2F%3E%3Cpath%20fill%3D%22%23d80621%22%20d%3D%22m30%207%203.2%207.1%204.3-2.1-.9%206.1%205.4%203.1-4.7%203.1%201.7%208.1-6.8-3.5-6.2%203.5%201.2-8.1-4.7-3.1%205.4-3.1-.8-6.1%204%202.1z%22%2F%3E%3C%2Fsvg%3E%0A", nom: "Canada", continent: "Amérique" },
  { id: 9, drapeau: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2060%2040%22%3E%3Cpath%20fill%3D%22%2374acdf%22%20d%3D%22M0%200h60v13.33H0zM0%2026.67h60V40H0z%22%2F%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22M0%2013.33h60v13.34H0z%22%2F%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2220%22%20r%3D%225.3%22%20fill%3D%22%23f6b40e%22%2F%3E%3Cg%20stroke%3D%22%2385340a%22%20stroke-width%3D%22.8%22%3E%3Cpath%20d%3D%22M30%2012v16M22%2020h16M24.34%2014.34l11.32%2011.32M35.66%2014.34%2024.34%2025.66%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E%0A", nom: "Argentine", continent: "Amérique" },
  { id: 10, drapeau: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2060%2040%22%3E%3Crect%20width%3D%2260%22%20height%3D%2240%22%20fill%3D%22%23de2910%22%2F%3E%3Cg%20fill%3D%22%23ffde00%22%3E%3Cpath%20d%3D%22m12%205%201.5%204.5H18l-3.6%202.6%201.4%204.4-3.8-2.8-3.8%202.8%201.4-4.4L6%209.5h4.5z%22%2F%3E%3Cpath%20d%3D%22m24%204%20.4%201.3%201.3.1-1%20.8.3%201.3-1-.8-1.1.7.4-1.3-.9-.8%201.2-.1zM27%209l.4%201.3%201.3.1-1%20.8.3%201.3-1-.8-1.1.7.4-1.3-.9-.8%201.2-.1zM27%2015l.4%201.3%201.3.1-1%20.8.3%201.3-1-.8-1.1.7.4-1.3-.9-.8%201.2-.1zM24%2020l.4%201.3%201.3.1-1%20.8.3%201.3-1-.8-1.1.7.4-1.3-.9-.8%201.2-.1z%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E%0A", nom: "Chine", continent: "Asie" },
  { id: 11, drapeau: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2060%2040%22%3E%3Crect%20width%3D%2260%22%20height%3D%2240%22%20fill%3D%22%23fff%22%2F%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2220%22%20r%3D%2212%22%20fill%3D%22%23bc002d%22%2F%3E%3C%2Fsvg%3E%0A", nom: "Japon", continent: "Asie" },
  { id: 12, drapeau: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2060%2040%22%3E%3Crect%20width%3D%2260%22%20height%3D%2240%22%20fill%3D%22%23fff%22%2F%3E%3Cpath%20stroke%3D%22%23cc0001%22%20stroke-width%3D%222.86%22%20d%3D%22M0%201.43h60M0%207.14h60M0%2012.86h60M0%2018.57h60M0%2024.29h60M0%2030h60M0%2035.71h60%22%2F%3E%3Cpath%20fill%3D%22%23010066%22%20d%3D%22M0%200h27v21.5H0z%22%2F%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%2210.5%22%20r%3D%226.5%22%20fill%3D%22%23ffcc00%22%2F%3E%3Ccircle%20cx%3D%2215%22%20cy%3D%229%22%20r%3D%225.3%22%20fill%3D%22%23010066%22%2F%3E%3Cpath%20fill%3D%22%23ffcc00%22%20d%3D%22m20%204%20.9%202.7h2.8l-2.3%201.7.9%202.7-2.3-1.7-2.3%201.7.9-2.7-2.3-1.7h2.8z%22%2F%3E%3C%2Fsvg%3E%0A", nom: "Malaisie", continent: "Asie" },
  { id: 13, drapeau: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2060%2040%22%3E%3Crect%20width%3D%2260%22%20height%3D%2240%22%20fill%3D%22%2300008b%22%2F%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22M0%200h24v16H0z%22%2F%3E%3Cpath%20stroke%3D%22%23c8102e%22%20stroke-width%3D%224%22%20d%3D%22m0%200%2024%2016M24%200%200%2016%22%2F%3E%3Cpath%20stroke%3D%22%23fff%22%20stroke-width%3D%228%22%20d%3D%22M12%200v16M0%208h24%22%2F%3E%3Cpath%20stroke%3D%22%23c8102e%22%20stroke-width%3D%224%22%20d%3D%22M12%200v16M0%208h24%22%2F%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22m40%207%201.1%203.3h3.4l-2.8%202%201.1%203.3-2.8-2-2.8%202%201.1-3.3-2.8-2h3.4zM51%2019l.8%202.2h2.3l-1.9%201.4.7%202.2-1.9-1.4-1.9%201.4.7-2.2-1.9-1.4h2.3zM39%2027l.8%202.2h2.3l-1.9%201.4.7%202.2-1.9-1.4-1.9%201.4.7-2.2-1.9-1.4h2.3zM28%2019l.8%202.2h2.3l-1.9%201.4.7%202.2-1.9-1.4-1.9%201.4.7-2.2-1.9-1.4H28zM49%2031l.8%202.2h2.3l-1.9%201.4.7%202.2-1.9-1.4-1.9%201.4.7-2.2-1.9-1.4h2.3z%22%2F%3E%3C%2Fsvg%3E%0A", nom: "Australie", continent: "Océanie" },
];

// Fonctions internes pour retrouver des établissements sans afficher la liste.
export function rechercherEtablissements({ continent, pays: nomPays, terme = "" } = {}) {
  const recherche = terme.trim().toLocaleLowerCase("fr");

  return etablissements.filter((etablissement) => {
    const correspondAuContinent = !continent || etablissement.continent === continent;
    const correspondAuPays = !nomPays || etablissement.pays === nomPays;
    const texte = `${etablissement.nom} ${etablissement.ville} ${etablissement.pays} ${etablissement.domaine}`.toLocaleLowerCase("fr");
    return correspondAuContinent && correspondAuPays && texte.includes(recherche);
  });
}

