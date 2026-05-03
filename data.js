// data.js — Données de démonstration CRM Osmosis
// Toutes les données sont fictives à des fins de maquette

const DATA = {

  technicians: [
    { id: 1, name: "Youssef Amrani",  initials: "YA", phone: "+212 661 23 45 67", zone: "Casablanca Nord",   color: "blue"   },
    { id: 2, name: "Hamza Benali",    initials: "HB", phone: "+212 662 34 56 78", zone: "Casablanca Sud",    color: "violet" },
    { id: 3, name: "Karim Tazi",      initials: "KT", phone: "+212 663 45 67 89", zone: "Rabat",             color: "emerald"},
    { id: 4, name: "Rachid Oukili",   initials: "RO", phone: "+212 664 56 78 90", zone: "Casablanca Centre", color: "amber"  }
  ],

  customers: [
    { id:  1, name: "Mohamed Alaoui",   phone: "+212 661 11 22 33", address: "45 Rue des Fleurs, Maarif, Casablanca",        city: "Casablanca", since: "2023-03-15" },
    { id:  2, name: "Fatima Benomar",   phone: "+212 662 22 33 44", address: "12 Bd d'Anfa, Ain Diab, Casablanca",           city: "Casablanca", since: "2022-11-08" },
    { id:  3, name: "Hassan Chraibi",   phone: "+212 663 33 44 55", address: "7 Rue Ibn Battouta, Hay Riad, Rabat",          city: "Rabat",      since: "2024-01-20" },
    { id:  4, name: "Nadia Essaidi",    phone: "+212 664 44 55 66", address: "23 Avenue Al Qods, Agdal, Rabat",              city: "Rabat",      since: "2023-07-12" },
    { id:  5, name: "Youssef Filali",   phone: "+212 665 55 66 77", address: "8 Rue Colbert, Bourgogne, Casablanca",         city: "Casablanca", since: "2022-05-30" },
    { id:  6, name: "Samira Ghali",     phone: "+212 666 66 77 88", address: "19 Rue de Tunis, Californie, Casablanca",      city: "Casablanca", since: "2024-03-18" },
    { id:  7, name: "Omar Haddad",      phone: "+212 667 77 88 99", address: "3 Rue Ain Khalouiya, Souissi, Rabat",          city: "Rabat",      since: "2023-09-05" },
    { id:  8, name: "Latifa Idrissi",   phone: "+212 668 88 99 00", address: "56 Bd du Nil, Anfa, Casablanca",               city: "Casablanca", since: "2022-08-22" },
    { id:  9, name: "Khalid Jamai",     phone: "+212 669 99 00 11", address: "11 Rue Soumaya, Racine, Casablanca",           city: "Casablanca", since: "2024-02-14" },
    { id: 10, name: "Aicha Kettani",    phone: "+212 660 01 12 23", address: "34 Avenue Hassan II, Hassan, Rabat",           city: "Rabat",      since: "2023-04-01" },
    { id: 11, name: "Rachid Laroui",    phone: "+212 661 12 23 34", address: "67 Rue Ghandi, Palmier, Casablanca",           city: "Casablanca", since: "2022-12-10" },
    { id: 12, name: "Zineb Mansouri",   phone: "+212 662 23 34 45", address: "4 Rue Jean Jaurès, Gauthier, Casablanca",      city: "Casablanca", since: "2023-10-25" },
    { id: 13, name: "Brahim Naciri",    phone: "+212 663 34 45 56", address: "29 Avenue de France, Agdal, Rabat",            city: "Rabat",      since: "2024-04-02" },
    { id: 14, name: "Houda Ouali",      phone: "+212 664 45 56 67", address: "15 Rue du Parc, CIL, Casablanca",              city: "Casablanca", since: "2023-06-18" },
    { id: 15, name: "Tariq Radi",       phone: "+212 665 56 67 78", address: "88 Lotissement Tassila, Bouskoura",            city: "Casablanca", since: "2022-09-15" }
  ],

  machineTypes: [
    { id: 1, name: "Osmoseur domestique", intervalDays: 120, maintenanceAction: "Changement de filtre",     icon: "droplets" },
    { id: 2, name: "Adoucisseur",         intervalDays:  90, maintenanceAction: "Régénération du sel",      icon: "filter"   },
    { id: 3, name: "Filtre sous-évier",   intervalDays: 180, maintenanceAction: "Changement de cartouche",  icon: "zap"      }
  ],

  installedMachines: [
    { id:  1, customerId:  1, machineTypeId: 1, model: "AQUA-PRO 500",   installDate: "2023-03-15", lastMaintenance: "2025-11-15", serial: "AP500-2023-001" },
    { id:  2, customerId:  2, machineTypeId: 2, model: "SOFTMAX 200",    installDate: "2022-11-08", lastMaintenance: "2025-08-15", serial: "SM200-2022-045" },
    { id:  3, customerId:  3, machineTypeId: 3, model: "CLEARFLOW F3",   installDate: "2024-01-20", lastMaintenance: "2025-07-20", serial: "CF3-2024-012"  },
    { id:  4, customerId:  4, machineTypeId: 1, model: "AQUA-PRO 750",   installDate: "2023-07-12", lastMaintenance: "2025-11-01", serial: "AP750-2023-018" },
    { id:  5, customerId:  4, machineTypeId: 3, model: "CLEARFLOW F2",   installDate: "2023-07-12", lastMaintenance: "2025-01-12", serial: "CF2-2023-033"  },
    { id:  6, customerId:  5, machineTypeId: 2, model: "SOFTMAX 100",    installDate: "2022-05-30", lastMaintenance: "2025-09-30", serial: "SM100-2022-021" },
    { id:  7, customerId:  6, machineTypeId: 1, model: "AQUA-PRO 500",   installDate: "2024-03-18", lastMaintenance: "2025-11-18", serial: "AP500-2024-067" },
    { id:  8, customerId:  7, machineTypeId: 3, model: "CLEARFLOW F3",   installDate: "2023-09-05", lastMaintenance: "2025-03-05", serial: "CF3-2023-089"  },
    { id:  9, customerId:  8, machineTypeId: 1, model: "AQUA-PRO 1000",  installDate: "2022-08-22", lastMaintenance: "2025-12-22", serial: "AP1000-2022-007"},
    { id: 10, customerId:  8, machineTypeId: 2, model: "SOFTMAX 200",    installDate: "2022-08-22", lastMaintenance: "2025-11-22", serial: "SM200-2022-031" },
    { id: 11, customerId:  9, machineTypeId: 1, model: "AQUA-PRO 500",   installDate: "2024-02-14", lastMaintenance: "2025-10-14", serial: "AP500-2024-041" },
    { id: 12, customerId: 10, machineTypeId: 2, model: "SOFTMAX 300",    installDate: "2023-04-01", lastMaintenance: "2025-10-01", serial: "SM300-2023-011" },
    { id: 13, customerId: 11, machineTypeId: 3, model: "CLEARFLOW F4",   installDate: "2022-12-10", lastMaintenance: "2025-06-10", serial: "CF4-2022-056"  },
    { id: 14, customerId: 12, machineTypeId: 1, model: "AQUA-PRO 500",   installDate: "2023-10-25", lastMaintenance: "2025-10-25", serial: "AP500-2023-092" },
    { id: 15, customerId: 13, machineTypeId: 1, model: "AQUA-PRO 750",   installDate: "2024-04-02", lastMaintenance: "2025-12-02", serial: "AP750-2024-003" },
    { id: 16, customerId: 13, machineTypeId: 3, model: "CLEARFLOW F2",   installDate: "2024-04-02", lastMaintenance: "2025-10-02", serial: "CF2-2024-015"  },
    { id: 17, customerId: 14, machineTypeId: 2, model: "SOFTMAX 150",    installDate: "2023-06-18", lastMaintenance: "2025-09-18", serial: "SM150-2023-028" },
    { id: 18, customerId: 15, machineTypeId: 3, model: "CLEARFLOW F3",   installDate: "2022-09-15", lastMaintenance: "2025-03-15", serial: "CF3-2022-078"  }
  ],

  // Semaine du lundi 13/04/2026 au vendredi 17/04/2026
  // "Aujourd'hui" dans la maquette = lundi 14/04/2026
  appointments: [
    // Lundi 13/04
    { id:  1, customerId:  1, techId: 1, date: "2026-04-13", time: "08:00", type: "Maintenance",   status: "Confirmé",         notes: "Changement filtre RO + vérification pression" },
    { id:  2, customerId:  6, techId: 1, date: "2026-04-13", time: "10:00", type: "Installation",  status: "Confirmé",         notes: "Nouvelle installation AQUA-PRO 500" },
    { id:  3, customerId:  2, techId: 2, date: "2026-04-13", time: "09:00", type: "Maintenance",   status: "Non confirmé",     notes: "" },
    { id:  4, customerId:  5, techId: 2, date: "2026-04-13", time: "14:00", type: "Réparation",    status: "Confirmé",         notes: "Fuite détectée sous l'évier" },
    { id:  5, customerId:  3, techId: 3, date: "2026-04-13", time: "09:00", type: "Maintenance",   status: "Confirmé",         notes: "" },
    { id:  6, customerId:  7, techId: 3, date: "2026-04-13", time: "14:00", type: "Maintenance",   status: "Non confirmé",     notes: "" },
    { id:  7, customerId:  8, techId: 4, date: "2026-04-13", time: "08:00", type: "Maintenance",   status: "Confirmé",         notes: "Osmoseur + adoucisseur — prévoir 2h" },
    { id:  8, customerId: 12, techId: 4, date: "2026-04-13", time: "11:00", type: "Réparation",    status: "Annulé",           notes: "Client indisponible — à reprogrammer" },
    // Mardi 14/04 — "aujourd'hui" dans la maquette
    { id:  9, customerId:  9, techId: 1, date: "2026-04-14", time: "09:00", type: "Maintenance",   status: "Non confirmé",     notes: "" },
    { id: 10, customerId: 11, techId: 1, date: "2026-04-14", time: "14:00", type: "Maintenance",   status: "Confirmé",         notes: "" },
    { id: 11, customerId: 14, techId: 2, date: "2026-04-14", time: "10:00", type: "Maintenance",   status: "Confirmé",         notes: "Apporter sel régénérant 10 kg" },
    { id: 12, customerId: 15, techId: 2, date: "2026-04-14", time: "15:00", type: "Réparation",    status: "À reprogrammer",   notes: "Technicien malade lundi — reporté" },
    { id: 13, customerId:  4, techId: 3, date: "2026-04-14", time: "08:00", type: "Maintenance",   status: "Confirmé",         notes: "2 machines sur site" },
    { id: 14, customerId: 10, techId: 3, date: "2026-04-14", time: "11:00", type: "Installation",  status: "Non confirmé",     notes: "" },
    { id: 15, customerId: 13, techId: 4, date: "2026-04-14", time: "09:00", type: "Maintenance",   status: "Confirmé",         notes: "" },
    { id: 16, customerId:  1, techId: 4, date: "2026-04-14", time: "16:00", type: "Réparation",    status: "Confirmé",         notes: "Suivi suite à panne" },
    // Mercredi 15/04
    { id: 17, customerId:  2, techId: 1, date: "2026-04-15", time: "10:00", type: "Maintenance",   status: "Confirmé",         notes: "Report du 13/04" },
    { id: 18, customerId:  6, techId: 2, date: "2026-04-15", time: "09:00", type: "Réparation",    status: "Non confirmé",     notes: "" },
    { id: 19, customerId:  3, techId: 3, date: "2026-04-15", time: "14:00", type: "Maintenance",   status: "Confirmé",         notes: "" },
    { id: 20, customerId:  8, techId: 4, date: "2026-04-15", time: "08:00", type: "Maintenance",   status: "Confirmé",         notes: "" },
    // Jeudi 16/04
    { id: 21, customerId: 12, techId: 1, date: "2026-04-16", time: "09:00", type: "Installation",  status: "Confirmé",         notes: "Report annulation — matériel préparé" },
    { id: 22, customerId:  1, techId: 2, date: "2026-04-16", time: "10:00", type: "Réparation",    status: "Non confirmé",     notes: "" },
    { id: 23, customerId:  7, techId: 3, date: "2026-04-16", time: "09:00", type: "Maintenance",   status: "Confirmé",         notes: "" },
    { id: 24, customerId: 15, techId: 4, date: "2026-04-16", time: "14:00", type: "Réparation",    status: "Confirmé",         notes: "Report du 14/04" },
    // Vendredi 17/04
    { id: 25, customerId:  5, techId: 1, date: "2026-04-17", time: "08:00", type: "Maintenance",   status: "Confirmé",         notes: "" },
    { id: 26, customerId: 11, techId: 2, date: "2026-04-17", time: "09:00", type: "Maintenance",   status: "Non confirmé",     notes: "" },
    { id: 27, customerId:  4, techId: 3, date: "2026-04-17", time: "10:00", type: "Réparation",    status: "Confirmé",         notes: "" },
    { id: 28, customerId:  9, techId: 4, date: "2026-04-17", time: "14:00", type: "Maintenance",   status: "Confirmé",         notes: "" }
  ],

  visitHistory: [
    { id: 1, customerId: 1, techId: 1, date: "2026-01-10", type: "Maintenance", notes: "Changement filtre RO. Pression de sortie : 5,2 bar. TDS avant : 312 ppm, après : 18 ppm.",          parts: ["Filtre RO 75GPD", "Joint torique"] },
    { id: 2, customerId: 1, techId: 2, date: "2025-09-22", type: "Réparation",  notes: "Fuite sur raccord d'entrée réparée. Remplacement du raccord rapide 1/4\".",                          parts: ["Raccord rapide 1/4\""] },
    { id: 3, customerId: 1, techId: 1, date: "2025-05-18", type: "Maintenance", notes: "Changement filtre sédiment + filtre charbon. Vérification membrane OK.",                            parts: ["Filtre sédiment 5µ", "Filtre charbon actif"] },
    { id: 4, customerId: 1, techId: 1, date: "2023-03-15", type: "Installation","notes": "Installation initiale AQUA-PRO 500. Client formé à l'utilisation. Robinet dédié posé.",          parts: ["Kit complet osmoseur", "Robinet dédié chrome", "Tuyaux LLDPE 6m"] },
    { id: 5, customerId: 2, techId: 2, date: "2026-02-05", type: "Maintenance", notes: "Régénération sel. Débit de traitement : 1,2 m³/h. Dureté entrée : 38°f, sortie : 2°f.",            parts: ["Sel régénérant 10 kg"] },
    { id: 6, customerId: 2, techId: 2, date: "2025-11-10", type: "Maintenance", notes: "Vérification complète. Nettoyage résine et bac sel. Tout OK.",                                       parts: [] },
    { id: 7, customerId: 4, techId: 3, date: "2026-03-01", type: "Maintenance", notes: "2 machines vérifiées. Osmoseur : filtre changé. Filtre sous-évier : cartouche changée.",             parts: ["Filtre RO 75GPD", "Cartouche filtrante 10\""] },
    { id: 8, customerId: 3, techId: 3, date: "2026-01-25", type: "Maintenance", notes: "Cartouche 10\" changée. Débit normal rétabli. Prochain changement dans 6 mois.",                    parts: ["Cartouche filtrante 10\""] }
  ],

  messages: [
    // Mohamed Alaoui (id: 1) — hot lead converti en RDV
    { id:  1, customerId: 1, from: "system",   date: "2026-04-10T09:00:00", type: "maintenance_reminder",
      text: "Bonjour *Mohamed Alaoui* 👋\n\nVotre *Osmoseur domestique AQUA-PRO 500* a besoin de son entretien régulier (changement de filtre).\n\nCela fait 147 jours depuis le dernier entretien. La qualité de votre eau peut être affectée.\n\nSouhaitez-vous prendre rendez-vous ?" },
    { id:  2, customerId: 1, from: "customer", date: "2026-04-10T11:23:00", type: "button_response", action: "rdv",
      text: "📅 Je veux prendre rendez-vous" },
    { id:  3, customerId: 1, from: "system",   date: "2026-04-10T11:23:00", type: "auto_reply",
      text: "Parfait ! 🎉 Notre équipe va vous contacter très prochainement pour fixer un créneau qui vous convient." },
    { id:  4, customerId: 1, from: "system",   date: "2026-04-12T10:00:00", type: "rdv_confirmation",
      text: "Bonjour *Mohamed Alaoui*,\n\nVotre rendez-vous est confirmé pour le :\n📅 *Lundi 14/04/2026 à 16h00*\n👷 Technicien : *Rachid Oukili*\n📍 45 Rue des Fleurs, Maarif\n\nPouvez-vous confirmer votre disponibilité ?" },
    { id:  5, customerId: 1, from: "customer", date: "2026-04-12T14:30:00", type: "button_response", action: "confirm",
      text: "✅ Je confirme" },

    // Fatima Benomar (id: 2) — en attente
    { id:  6, customerId: 2, from: "system",   date: "2026-04-08T09:00:00", type: "maintenance_reminder",
      text: "Bonjour *Fatima Benomar* 👋\n\nVotre *Adoucisseur SOFTMAX 200* nécessite une régénération du sel (90 jours écoulés).\n\nSouhaitez-vous prendre rendez-vous ?" },
    { id:  7, customerId: 2, from: "customer", date: "2026-04-09T08:45:00", type: "button_response", action: "done",
      text: "✔️ Déjà fait / Pas besoin" },
    { id:  8, customerId: 2, from: "system",   date: "2026-04-13T09:00:00", type: "rdv_confirmation",
      text: "Bonjour *Fatima Benomar*,\n\nNous vous proposons un rendez-vous pour vérifier votre adoucisseur :\n📅 *Mercredi 15/04/2026 à 10h00*\n👷 Technicien : *Youssef Amrani*\n\nPouvez-vous confirmer ?" },

    // Khalid Jamai (id: 9) — relance sans réponse
    { id:  9, customerId: 9, from: "system",   date: "2026-04-03T09:00:00", type: "maintenance_reminder",
      text: "Bonjour *Khalid Jamai* 👋\n\nVotre *Osmoseur domestique AQUA-PRO 500* dépasse les 120 jours recommandés sans entretien.\n\nSouhaitez-vous prendre rendez-vous ?" },
    { id: 10, customerId: 9, from: "system",   date: "2026-04-13T09:00:00", type: "relance",
      text: "Bonjour *Khalid Jamai*,\n\n⚠️ Nous n'avons pas eu de vos nouvelles depuis notre message du 03/04.\n\nVotre filtre dépasse maintenant *157 jours* sans remplacement. Eau potentiellement non filtrée.\n\nSouhaitez-vous prendre rendez-vous ?" }
  ],

  followups: [
    // À envoyer
    { id:  1, customerId:  5, machineId:  6, status: "a_envoyer",  action: "Régénération du sel",     dueDate: "2026-04-18", lastContact: null,         daysSince: null },
    { id:  2, customerId: 10, machineId: 12, status: "a_envoyer",  action: "Régénération du sel",     dueDate: "2026-04-20", lastContact: null,         daysSince: null },
    { id:  3, customerId: 11, machineId: 13, status: "a_envoyer",  action: "Changement de cartouche", dueDate: "2026-04-22", lastContact: null,         daysSince: null },
    { id:  4, customerId: 15, machineId: 18, status: "a_envoyer",  action: "Changement de cartouche", dueDate: "2026-04-25", lastContact: null,         daysSince: null },
    // En attente de réponse
    { id:  5, customerId:  2, machineId:  2, status: "en_attente", action: "Régénération du sel",     dueDate: "2026-04-08", lastContact: "2026-04-08", daysSince:  6 },
    { id:  6, customerId:  7, machineId:  8, status: "en_attente", action: "Changement de cartouche", dueDate: "2026-04-05", lastContact: "2026-04-05", daysSince:  9 },
    { id:  7, customerId: 14, machineId: 17, status: "en_attente", action: "Régénération du sel",     dueDate: "2026-04-10", lastContact: "2026-04-10", daysSince:  4 },
    // Hot Leads 🔥 — ont cliqué "Je veux prendre RDV"
    { id:  8, customerId:  1, machineId:  1, status: "hot_lead",   action: "Changement de filtre",    dueDate: "2026-04-10", lastContact: "2026-04-10", daysSince:  4, clickedAt: "2026-04-10T11:23:00" },
    { id:  9, customerId:  6, machineId:  7, status: "hot_lead",   action: "Changement de filtre",    dueDate: "2026-04-07", lastContact: "2026-04-07", daysSince:  7, clickedAt: "2026-04-07T16:45:00" },
    { id: 10, customerId: 13, machineId: 15, status: "hot_lead",   action: "Changement de filtre",    dueDate: "2026-04-12", lastContact: "2026-04-12", daysSince:  2, clickedAt: "2026-04-12T09:10:00" },
    // Relances — > 10 jours sans réponse
    { id: 11, customerId:  9, machineId: 11, status: "relance",    action: "Changement de filtre",    dueDate: "2026-04-03", lastContact: "2026-04-03", daysSince: 11 },
    { id: 12, customerId:  3, machineId:  3, status: "relance",    action: "Changement de cartouche", dueDate: "2026-03-28", lastContact: "2026-03-28", daysSince: 17 },
    { id: 13, customerId:  8, machineId:  9, status: "relance",    action: "Changement de filtre",    dueDate: "2026-03-22", lastContact: "2026-03-22", daysSince: 23 }
  ]
};

// ─── Helpers ────────────────────────────────────────────────────────────────

function getCustomer(id)     { return DATA.customers.find(c => c.id === id); }
function getTechnician(id)   { return DATA.technicians.find(t => t.id === id); }
function getMachine(id)      { return DATA.installedMachines.find(m => m.id === id); }
function getMachineType(id)  { return DATA.machineTypes.find(mt => mt.id === id); }

function formatDate(dateStr) {
  if (!dateStr) return '—';
  const [y, m, d] = dateStr.split('-');
  return `${d}/${m}/${y}`;
}

function formatDateTime(dateTimeStr) {
  if (!dateTimeStr) return '—';
  const dt = new Date(dateTimeStr);
  const d = String(dt.getDate()).padStart(2,'0');
  const m = String(dt.getMonth()+1).padStart(2,'0');
  const y = dt.getFullYear();
  const h = String(dt.getHours()).padStart(2,'0');
  const mn = String(dt.getMinutes()).padStart(2,'0');
  return `${d}/${m}/${y} à ${h}:${mn}`;
}

function statusBadge(status) {
  const map = {
    "Confirmé":       "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200",
    "Non confirmé":   "bg-amber-100 text-amber-700 ring-1 ring-amber-200",
    "Annulé":         "bg-red-100 text-red-700 ring-1 ring-red-200",
    "À reprogrammer": "bg-sky-100 text-sky-700 ring-1 ring-sky-200"
  };
  return map[status] || "bg-gray-100 text-gray-600";
}

function statusDot(status) {
  const map = {
    "Confirmé":       "bg-emerald-500",
    "Non confirmé":   "bg-amber-400",
    "Annulé":         "bg-red-500",
    "À reprogrammer": "bg-sky-500"
  };
  return map[status] || "bg-gray-400";
}

function techColor(techId) {
  const colors = { 1: "bg-blue-100 text-blue-700", 2: "bg-violet-100 text-violet-700", 3: "bg-emerald-100 text-emerald-700", 4: "bg-amber-100 text-amber-700" };
  return colors[techId] || "bg-gray-100 text-gray-600";
}

function typeIcon(type) {
  const map = { "Maintenance": "wrench", "Installation": "package", "Réparation": "alert-triangle" };
  return map[type] || "calendar";
}

// "aujourd'hui" dans la maquette = 14/04/2026
const TODAY = "2026-04-14";
