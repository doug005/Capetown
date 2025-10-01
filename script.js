document.addEventListener('DOMContentLoaded', () => {
  // Home Page
  const welcome = document.getElementById('welcome-message');
  if (welcome) {
    const now = new Date();
    welcome.textContent = `Welcome! Today is ${now.toLocaleDateString('en-US', {year: 'numeric', month: 'long', day: 'numeric'})} at ${now.toLocaleTimeString()}.`;

    // Change background
    const bgButton = document.getElementById('change-bg');
    if (bgButton) {
      bgButton.addEventListener('click', () => {
        const randomColor = () => `rgb(${Math.floor(Math.random()*256)}, ${Math.floor(Math.random()*256)}, ${Math.floor(Math.random()*256)})`;
        document.body.style.background = randomColor();
      });
    }

    // Slideshow
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;

    function showSlide(i) {
      slides.forEach((s, idx) => {
        s.style.display = idx === i ? 'block' : 'none';
      });
    }
    showSlide(currentSlide);

    const nextBtn = document.getElementById('next');
    const prevBtn = document.getElementById('prev');

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
      });
    }

    if (slides.length > 0) {
      setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
      }, 3000);
    }

    // Weather
    async function getWeather() {
      try {
        const res = await fetch('https://api.open-meteo.com/v1/forecast?latitude=-33.92&longitude=18.42&current_weather=true');
        const data = await res.json();
        const { temperature, weathercode } = data.current_weather;

        const weatherCodes = {
          0: 'Clear sky',
          2: 'Partly cloudy',
          3: 'Overcast',
          61: 'Light rain',
          65: 'Heavy rain',
          95: 'Thunderstorm',
          99: 'Severe storm'
        };

        const condition = weatherCodes[weathercode] || 'Unknown';
        document.getElementById('weather-display').innerHTML = `
          <h3>Current Weather in Cape Town</h3>
          <p>Temperature: ${temperature}°C</p>
          <p>Condition: ${condition}</p>
        `;
      } catch (e) {
        document.getElementById('weather-display').textContent = 'Unable to load weather data.';
      }
    }
    getWeather();
  }

  // About Page
  
  if (document.getElementById('history-section')) {
    const destination = {
      history: "Cape Town’s story begins in the 1600s, when Dutch settlers established a supply station on its shores. Over the centuries, the city became a key port for traders and explorers traveling around the Cape of Good Hope.",
      culture: "Its rich history is reflected in its architecture, from Cape Dutch buildings to colonial-era landmarks. The city is also known for its diverse cultural mix, influenced by African, European, and Asian traditions. Music, cuisine, and art flourish here, creating a vibrant atmosphere that captivates visitors and locals alike.",
      attractions: "From the breathtaking Table Mountain to the lively V&A Waterfront, Cape Town has endless attractions to explore. Adventure seekers can hike Lion’s Head, while those seeking relaxation can enjoy the beaches of Camps Bay. History enthusiasts often visit Robben Island, where Nelson Mandela was imprisoned, for an eye-opening experience. Other must-see spots include Kirstenbosch Botanical Gardens, Bo-Kaap’s colorful houses, and Boulders Beach, home to a colony of African penguins."
 };

    document.getElementById('history-section').innerHTML = `
      <h2>History & Culture</h2>
      <p>${destination.history}</p>
      <p>${destination.culture}</p>
    `;

    document.getElementById('attractions-section').innerHTML = `
      <h2>Must-See Attractions</h2>
      <p>${destination.attractions}</p>
    `;

    // Toggle extra info
    const toggleBtn = document.getElementById('toggle-more');
    const extraInfo = document.getElementById('extra-info');
    toggleBtn.addEventListener('click', () => {
      const isHidden = extraInfo.style.display === 'none';
      extraInfo.style.display = isHidden ? 'block' : 'none';
      toggleBtn.textContent = isHidden ? 'Show Less' : 'Show More Info';
    });

    // Fun facts
    const funFacts = [
      'Cape Town is often called the "Mother City" because it was the first European settlement in South Africa.',
      'Table Mountain is one of the New 7 Wonders of Nature.',
      'Cape Town has over 3,000 plant species in its fynbos biome, more than the entire UK.',
      'The Cape of Good Hope was once known as the "Cape of Storms".',
      'Cape Town is home to the world\'s largest timed cycle race, the Cape Town Cycle Tour.',
      'The world\'s first human heart transplant was performed in Cape Town in 1967.',
      'Cape Town is the second most populous city in South Africa, after Johannesburg.',
      'Cape Town has the oldest wine industry outside of Europe, dating back to 1659.'
    ];
    const funFactEl = document.getElementById('fun-fact');
    function newFact() {
      funFactEl.textContent = funFacts[Math.floor(Math.random()*funFacts.length)];
    }
    newFact();
    document.getElementById('new-fun-fact').addEventListener('click', newFact);
  }

  // Gallery Page
  if (document.querySelector('.gallery')) {
    const lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    lightbox.style.position = 'fixed';
    lightbox.style.top = '0';
    lightbox.style.left = '0';
    lightbox.style.width = '100%';
    lightbox.style.height = '100%';
    lightbox.style.background = 'rgba(0,0,0,0.8)';
    lightbox.style.display = 'flex';
    lightbox.style.justifyContent = 'center';
    lightbox.style.alignItems = 'center';
    lightbox.style.zIndex = '1000';
    lightbox.style.visibility = 'hidden';

    const lbImage = document.createElement('img');
    lbImage.style.maxWidth = '90%';
    lbImage.style.maxHeight = '90%';
    lightbox.appendChild(lbImage);
    document.body.appendChild(lightbox);

    const galleryImages = document.querySelectorAll('.gallery img');
    galleryImages.forEach(img => {
      img.addEventListener('click', () => {
        lbImage.src = img.src;
        lightbox.style.visibility = 'visible';
      });
    });

    lightbox.addEventListener('click', () => {
      lightbox.style.visibility = 'hidden';
    });

    // Filtering
    const buttons = document.querySelectorAll('#filters button');
    const items = document.querySelectorAll('.gallery figure');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        items.forEach(item => {
          item.style.display = (filter === 'all' || item.dataset.category === filter) ? 'block' : 'none';
        });
      });
    });
  }
});
