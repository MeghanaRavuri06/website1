// For future interactivity (e.g., form submission)
const form = document.getElementById('contact-form');
form.addEventListener('submit', function(e){
  e.preventDefault();
  alert("Message sent! (mock)");
  form.reset();
});
