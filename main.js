/* ══════════════════════════════════════════
   KARV — main.js
══════════════════════════════════════════ */

/* ── LANGUAGE TOGGLE ── */
let lang = 'ar';

function setLang(l) {
  lang = l;
  document.getElementById('btn-ar').classList.toggle('active', l === 'ar');
  document.getElementById('btn-en').classList.toggle('active', l === 'en');
  document.querySelectorAll('[data-ar]').forEach(el => {
    el.textContent = l === 'ar' ? el.dataset.ar : el.dataset.en;
  });
  document.documentElement.setAttribute('lang', l);
  document.documentElement.setAttribute('dir', l === 'ar' ? 'rtl' : 'ltr');
}

/* ── MODAL ── */
function openModal(id) {
  document.getElementById('modal-' + id).classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  document.getElementById('modal-' + id).classList.remove('open');
  document.body.style.overflow = '';
}

// Close modal when clicking outside
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.modal-bg').forEach(m => {
    m.addEventListener('click', e => {
      if (e.target === m) {
        m.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  });
});

/* ── TRAINER SELECT ── */
let chosenTrainer = '';

function selTrainer(card, name) {
  document.querySelectorAll('.trainer-card').forEach(c => c.classList.remove('sel'));
  card.classList.add('sel');
  chosenTrainer = name;
}

/* ── SUBMIT TRAINER RATING ── */
function submitTrainer() {
  if (!chosenTrainer) {
    showToast('⚠️ يرجى اختيار مدرب أولاً', '#b07a00');
    return;
  }
  const stars = document.querySelector('input[name="trate"]:checked');
  if (!stars) {
    showToast('⚠️ يرجى تحديد عدد النجوم', '#b07a00');
    return;
  }
  closeModal('trainer');
  showToast(`⭐ شكراً! تم تقييم ${chosenTrainer} بـ ${stars.value} نجوم`, '#17763a');
  // Reset form
  document.querySelectorAll('input[name="trate"]').forEach(r => r.checked = false);
  document.getElementById('tcomment').value = '';
  chosenTrainer = '';
  document.querySelectorAll('.trainer-card').forEach(c => c.classList.remove('sel'));
}

/* ── TOAST ── */
function showToast(msg, color = '#17763a') {
  const t = document.getElementById('toast');
  t.style.background = color;
  document.getElementById('tmsg').textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3400);
}
