const $ = id => document.getElementById(id);
const money = n => (n / 100).toLocaleString('en-PH', {style:'currency', currency:'PHP'});
let booking = null;
try { booking = JSON.parse(sessionStorage.getItem('paymentBooking')); } catch {}
const valid = booking && typeof booking.bookingId === 'string' && booking.bookingId.trim() &&
 ['tourAmount','hotelAmount','discount'].every(k => Number.isFinite(booking[k]) && booking[k] >= 0) &&
 booking.discount <= booking.tourAmount + booking.hotelAmount;
const cents = n => Math.round(n * 100);
const total = valid ? cents(booking.tourAmount) + cents(booking.hotelAmount) - cents(booking.discount) : 0;
const form = $('paymentForm');
const button = $('payButton');
if (valid && total > 0) {
 $('packageName').textContent = booking.packageName || 'Tour booking';
 $('guestInfo').textContent = `${booking.guests || '—'} guests · ${booking.room || 'No accommodation'}`;
 $('tour').textContent = money(cents(booking.tourAmount));
 $('hotel').textContent = money(cents(booking.hotelAmount));
 $('discount').textContent = '−' + money(cents(booking.discount));
 $('total').textContent = $('due').textContent = money(total);
 button.disabled = false;
 button.textContent = 'Pay ' + money(total);
} else {
 $('sampleNotice').textContent = 'Please complete your booking information before proceeding to payment.';
}
form.addEventListener('submit', async event => {
 event.preventDefault();
 if (!valid || total <= 0 || button.disabled) return;
 button.disabled = true;
 button.textContent = 'Opening checkout…';
 $('result').textContent = '';
 try {
  // Implement this authenticated endpoint in Laravel. Recalculate prices on the server.
  const response = await fetch('/api/payments/checkout', {
   method:'POST', credentials:'same-origin',
   headers:{'Content-Type':'application/json','Accept':'application/json'},
   body:JSON.stringify({booking_id:booking.bookingId, method:new FormData(form).get('method')})
  });
  if (!response.ok) throw new Error('Checkout unavailable');
  const data = await response.json();
  const url = new URL(data.checkout_url);
  if (url.protocol !== 'https:' || !(url.hostname === 'paymongo.com' || url.hostname.endsWith('.paymongo.com'))) throw new Error('Invalid checkout URL');
  window.location.assign(url.href);
 } catch {
  $('result').textContent = 'Payment checkout is currently unavailable. Please try again later or contact the travel agency.';
  button.disabled = false;
  button.textContent = 'Pay ' + money(total);
 }
});

// Shared header controls (standalone fallback).
const searchToggle = $('headerSearchToggle');
const searchForm = $('headerSearchForm');
searchToggle.addEventListener('click', () => {
    searchForm.hidden = !searchForm.hidden;
    searchToggle.setAttribute('aria-expanded', String(!searchForm.hidden));
    if (!searchForm.hidden) $('home-location-search').focus();
});
searchForm.addEventListener('submit', event => {
    event.preventDefault();
    const query = $('home-location-search').value.trim();
    if (!query) return;
    window.location.href = 'index.html?search=' + encodeURIComponent(query);
});
const menu = $('mobileMenuToggle');
menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    $('mainNavigation').classList.toggle('active', open);
    $('mainNavigation').style.display = open ? 'flex' : '';
});
