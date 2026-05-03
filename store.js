// store.js — État partagé entre les pages via localStorage
// Permet aux réponses WhatsApp (import.html) d'être visibles dans le planning et le dashboard

const STORE_KEY = 'crm_imported_rdv';

const Store = {

  save(rows) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(rows)); } catch(e) {}
  },

  load() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY) || '[]'); } catch(e) { return []; }
  },

  clear() { localStorage.removeItem(STORE_KEY); },

  // RDV à afficher dans le planning (client a confirmé, ou pas répondu)
  getForPlanning() {
    return this.load().filter(r => ['confirmed', 'no_answer', 'sent'].includes(r.status));
  },

  // Clients ayant demandé à reprogrammer → table "À contacter"
  getToContact() {
    return this.load().filter(r => r.status === 'reschedule');
  },

  // Convertit une ligne importée en objet "appointment" compatible avec le planning
  toAppointment(row) {
    // DD/MM/YYYY → YYYY-MM-DD
    const dateISO = row.date
      ? row.date.split('/').reverse().join('-').replace(/^(\d{4})-(\d{1,2})-(\d{1,2})$/, (_, y,m,d) => `${y}-${m.padStart(2,'0')}-${d.padStart(2,'0')}`)
      : null;
    const statusMap = { confirmed: 'Confirmé', no_answer: 'Confirmé', sent: 'Non confirmé', pending: 'Non confirmé' };
    return {
      id: `imp_${row.id}`,
      isImported: true,
      nom: row.nom || '—',
      telephone: row.telephone || '',
      adresse: row.adresse || '',
      prestation: row.prestation || '',
      agentName: row.agent || '',
      telAgent: row.telAgent || '',
      date: dateISO,
      time: (row.heure || '09:00').trim(),
      type: _guessType(row.prestation),
      status: statusMap[row.status] || 'Non confirmé',
      notes: row.prestation || '',
      importStatus: row.status  // original import status (confirmed / no_answer / sent)
    };
  }
};

function _guessType(prestation) {
  if (!prestation) return 'Maintenance';
  const p = prestation.toLowerCase();
  if (p.includes('install')) return 'Installation';
  if (p.includes('répar') || p.includes('reparation') || p.includes('repair')) return 'Réparation';
  return 'Maintenance';
}

// Trouve le technicien correspondant à un nom d'agent (matching souple sur le prénom)
function matchAgentToTech(agentName) {
  if (!agentName || typeof DATA === 'undefined') return null;
  const parts = agentName.toLowerCase().split(/\s+/);
  return DATA.technicians.find(t => {
    const tParts = t.name.toLowerCase().split(/\s+/);
    return parts.some(p => p.length > 2 && tParts.some(tp => tp.startsWith(p) || p.startsWith(tp)));
  }) || null;
}
