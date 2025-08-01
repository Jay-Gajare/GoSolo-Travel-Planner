// Load trip data dynamically on trip listing page
function loadTrips() {
    fetch('/api/trips')
      .then(res => res.json())
      .then(data => {
        const tripList = document.getElementById('trip-list');
        data.forEach(trip => {
          const tripDiv = document.createElement('div');
          tripDiv.innerHTML = `
            <h3>${trip.title}</h3>
            <p>Location: ${trip.location}</p>
            <p>Pay: ${trip.pay}</p>
            <a href="/book"><button>Apply</button></a>
            <hr>
          `;
          tripList.appendChild(tripDiv);
        });
      });
  }
  
  // Submit form from book page
  function submitForm(event) {
    event.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;
  
    fetch('/api/book', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message })
    })
    .then(res => res.json())
    .then(data => {
      alert(data.message);
      window.location.href = "/trips";
    });
  }
  