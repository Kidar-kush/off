const urlParams = new URLSearchParams(window.location.search);
 const xmail = urlParams.get('email'); // Assuming email is passed as a query parameter       
  document.getElementById('display-email').textContent = xmail;

  console.log("display-email")