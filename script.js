// script.js - interactive behaviors + demo listing data
document.addEventListener('DOMContentLoaded', () => {
  // Set current year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    if (!expanded) nav.style.display = 'block';
    else nav.style.display = '';
  });

  // Example listings data - replace with API or real data
  const listings = [
    {
      id:1,
      title:"Stately Colonial in Loudonville",
      price:"$985,000",
      address:"255 Patroon Creek Blvd, Albany, NY",
      image:"assets/listing1.jpg",
      beds:"4 bd",
      baths:"3 ba"
    },
    {
      id:2,
      title:"Modern Townhome — Downtown Albany",
      price:"$625,000",
      address:"122 State St, Albany, NY",
      image:"assets/listing2.jpg",
      beds:"3 bd",
      baths:"2.5 ba"
    },
    {
      id:3,
      title:"Private Estate on 3 Acres",
      price:"$1,875,000",
      address:"Country Rd, Latham, NY",
      image:"assets/listing3.jpg",
      beds:"5 bd",
      baths:"4 ba"
    }
  ];

  const grid = document.getElementById('listing-grid');
  listings.forEach(l => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <img src="${l.image}" alt="${l.title}" />
      <div class="card-body">
        <h3>${l.title}</h3>
        <p class="muted">${l.address}</p>
        <p><strong>${l.price}</strong> · ${l.beds} · ${l.baths}</p>
        <p style="margin-top:0.6rem">
          <a class="btn btn-outline" href="#contact" onclick="document.querySelector('#contact-form input[name=name]').focus()">Inquire</a>
        </p>
      </div>
    `;
    grid.appendChild(card);
  });

  // Simple contact form validation (mailto fallback)
  const form = document.getElementById('contact-form');
  form.addEventListener('submit', (e) => {
    const email = form.querySelector('input[name=email]');
    const name = form.querySelector('input[name=name]');
    const message = form.querySelector('textarea[name=message]');
    if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
      e.preventDefault();
      alert('Please complete name, email, and message before sending.');
      return false;
    }
    // Let mailto handle actual sending (or configure a backend later)
  });
});
