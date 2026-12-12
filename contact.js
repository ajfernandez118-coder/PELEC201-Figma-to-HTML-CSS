// Contact form: prefill from a package link and open an email with the inquiry
const form = document.getElementById('inquiryForm');
const packageNote = document.getElementById('packageNote');
const messageBox = document.getElementById('message');

const params = new URLSearchParams(window.location.search);
const packageName = params.get('package');

if (packageName) {
  packageNote.textContent = 'Inquiring about: ' + packageName;
  packageNote.hidden = false;
  messageBox.value = "Hi! I'd like to ask about " + packageName + '.';
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const firstName = document.getElementById('first-name').value.trim();
  const lastName = document.getElementById('last-name').value.trim();
  const email = document.getElementById('email').value.trim();
  const eventDate = document.getElementById('event-date').value || 'Not set yet';
  const guests = document.getElementById('guests').value || 'Not set yet';

  const subject = packageName
    ? 'Inquiry: ' + packageName
    : 'Order Inquiry - PICA PICA by A&T';

  const body =
    'Name: ' + firstName + ' ' + lastName + '\n' +
    'Email: ' + email + '\n' +
    'Event date: ' + eventDate + '\n' +
    'Number of guests: ' + guests + '\n\n' +
    messageBox.value.trim();

  const url = 'https://mail.google.com/mail/?view=cm&fs=1' +
    '&to=' + encodeURIComponent('picapicabya&t@gmail.com') +
    '&su=' + encodeURIComponent(subject) +
    '&body=' + encodeURIComponent(body);

  window.open(url, '_blank', 'noopener');
});
