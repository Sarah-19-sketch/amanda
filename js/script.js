
document.getElementById('bookingForm').addEventListener('submit',function(e){
  e.preventDefault();
  document.getElementById('confirmation').textContent='Thank you! Your booking request has been received.';
});
