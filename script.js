// script.js - modal, booking submit, UPI and Telegram integration
const openBookingBtn = document.getElementById('openBookingBtn');
const heroBookBtn = document.getElementById('heroBookBtn');
const bookingModal = document.getElementById('bookingModal');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalBackdrop = document.getElementById('modalBackdrop');

function openBooking(){
  bookingModal.setAttribute('aria-hidden','false');
}
function closeBooking(){
  bookingModal.setAttribute('aria-hidden','true');
}

openBookingBtn?.addEventListener('click', openBooking);
heroBookBtn?.addEventListener('click', openBooking);
modalCloseBtn?.addEventListener('click', closeBooking);
modalBackdrop?.addEventListener('click', closeBooking);

async function postFormToServer(formEl){
  const resp = await fetch('sendToTelegram.php', { method: 'POST', body: new FormData(formEl) });
  return resp.text();
}

document.getElementById('payNow')?.addEventListener('click', async function(){
  const form = document.getElementById('bookingForm');
  const name = form.name.value.trim();
  const phone = form.phone.value.trim();
  const service = form.service.value.trim();
  const date = form.date.value;
  const time = form.time.value;
  if(!name || !phone || !service || !date || !time){
    alert('कृपया सभी विवरण भरें।');
    return;
  }
  const priceMatch = service.match(/-(\s*)(\d+)/);
  const amount = priceMatch ? priceMatch[2] : '1';
  const upiId = '9893398929@ybl';
  const payeeName = encodeURIComponent('E Planet Beauty Parlour');
  const tn = encodeURIComponent('Booking-'+Date.now());
  const upiLink = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${payeeName}&am=${amount}&cu=INR&tn=${tn}`;
  window.location.href = upiLink;
  setTimeout(async () => {
    try{
      const res = await postFormToServer(form);
      if(res.trim() === 'success'){
        window.location.href = 'success.html';
      } else {
        alert('Booking saved but Telegram notification failed.');
      }
    }catch(err){
      alert('Network error while notifying admin.');
    }
  }, 12000);
});

document.getElementById('bookingForm')?.addEventListener('submit', async function(e){
  e.preventDefault();
  const form = this;
  try{
    const res = await postFormToServer(form);
    if(res.trim() === 'success'){
      closeBooking();
      window.location.href = 'thankyou.html';
    } else {
      alert('Error sending booking. Try again.');
    }
  }catch(err){
    alert('Network error.');
  }
});
