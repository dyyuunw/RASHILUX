document.addEventListener("DOMContentLoaded", () => {
  const zodiacData = [
    {
      name: "Aries",
      symbol: "♈",
      date: "21 Maret – 19 April",
      element: "Api",
      planet: "Mars",
      image: "https://upload.wikimedia.org/wikipedia/commons/5/5e/Aries_constellation_map.svg",
      traits: "Berani, pionir, energik, kompetitif, dan jujur apa adanya.",
      description: "Sebagai zodiak pertama dalam lingkaran astrologi, Aries melambangkan awal yang baru dan keberanian murni. Dipengaruhi oleh planet Mars, Aries memiliki dorongan alami untuk memimpin, mengambil inisiatif, dan menaklukkan tantangan baru tanpa ragu."
    },
    {
      name: "Taurus",
      symbol: "♉",
      date: "20 April – 20 Mei",
      element: "Tanah",
      planet: "Venus",
      image: "https://upload.wikimedia.org/wikipedia/commons/e/e9/Taurus_constellation_map.svg",
      traits: "Stabil, setia, sabar, menghargai keindahan, dan pekerja keras.",
      description: "Taurus berakar kuat pada elemen Tanah dan dinaungi oleh Venus, planet keindahan dan kenyamanan. Mereka dikenal sangat dapat diandalkan, menyukai stabilitas jangka panjang, serta memiliki apresiasi tinggi terhadap seni, musik, dan ketenangan."
    },
    {
      name: "Gemini",
      symbol: "♊",
      date: "21 Mei – 20 Juni",
      element: "Udara",
      planet: "Merkurius",
      image: "https://upload.wikimedia.org/wikipedia/commons/1/11/Gemini_constellation_map.svg",
      traits: "Adaptif, komunikatif, cerdas, ekspresif, dan penuh rasa ingin tahu.",
      description: "Dilambangkan oleh si Kembar, Gemini mencerminkan dualitas pemikiran dan kelincahan intelektual. Di bawah pengaruh Merkurius, mereka adalah komunikator ulung yang cepat menyerap informasi baru dan mudah berbaur di berbagai lingkaran sosial."
    },
    {
      name: "Cancer",
      symbol: "♋",
      date: "21 Juni – 22 Juli",
      element: "Air",
      planet: "Bulan",
      image: "https://upload.wikimedia.org/wikipedia/commons/c/cb/Cancer_constellation_map.svg",
      traits: "Intuitif, penyayang, protektif, setia, dan peka secara emosional.",
      description: "Dinaungi oleh Bulan yang terus berubah fase, Cancer memiliki kedalaman emosi dan intuisi yang tajam. Seperti kepiting yang membawa rumahnya, mereka sangat menghargai keluarga, rasa aman, dan ikatan batin yang tulus."
    },
    {
      name: "Leo",
      symbol: "♌",
      date: "23 Juli – 22 Agustus",
      element: "Api",
      planet: "Matahari",
      image: "https://upload.wikimedia.org/wikipedia/commons/5/56/Leo_constellation_map.svg",
      traits: "Karismatik, murah hati, percaya diri, kreatif, dan berjiwa pemimpin.",
      description: "Dipusatkan oleh energi Matahari, Leo memancarkan kehangatan, vitalitas, dan kepercayaan diri alami. Mereka senang menginspirasi orang di sekitarnya, memiliki loyalitas tinggi, dan sering bersinar dalam bidang kreatif maupun kepemimpinan."
    },
    {
      name: "Virgo",
      symbol: "♍",
      date: "23 Agustus – 22 September",
      element: "Tanah",
      planet: "Merkurius",
      image: "https://upload.wikimedia.org/wikipedia/commons/0/0c/Virgo_constellation_map.svg",
      traits: "Analitis, teliti, praktis, perfeksionis, dan suka menolong.",
      description: "Virgo memadukan kecerdasan analitis Merkurius dengan kepraktisan elemen Tanah. Mereka unggul dalam melihat detail kecil yang terlewatkan orang lain, merancang sistem yang rapi, serta memberikan solusi nyata bagi orang-orang terdekat."
    },
    {
      name: "Libra",
      symbol: "♎",
      date: "23 September – 22 Oktober",
      element: "Udara",
      planet: "Venus",
      image: "https://upload.wikimedia.org/wikipedia/commons/4/49/Libra_constellation_map.svg",
      traits: "Diplomatis, adil, harmonis, estetis, dan kooperatif.",
      description: "Satu-satunya zodiak yang dilambangkan oleh benda mati (Timbangan), Libra berfokus pada keseimbangan, keadilan, dan harmoni relasi. Naungan Venus membuat mereka memiliki selera estetika tinggi dan kemampuan menengahi konflik dengan anggun."
    },
    {
      name: "Scorpio",
      symbol: "♏",
      date: "23 Oktober – 21 November",
      element: "Air",
      planet: "Pluto & Mars",
      image: "https://upload.wikimedia.org/wikipedia/commons/3/38/Scorpius_constellation_map.svg",
      traits: "Intens, misterius, fokus, transformatif, dan sangat setia.",
      description: "Scorpio adalah simbol kedalaman jiwa dan transformasi. Mereka tidak menyukai hal-hal yang dangkal; ketika berkomitmen pada suatu tujuan atau hubungan, Scorpio melakukannya dengan fokus penuh, ketangguhan, dan ketajaman intuisi."
    },
    {
      name: "Sagitarius",
      symbol: "♐",
      date: "22 November – 21 Desember",
      element: "Api",
      planet: "Jupiter",
      image: "https://upload.wikimedia.org/wikipedia/commons/5/54/Sagittarius_constellation_map.svg",
      traits: "Optimis, petualang, filosofis, jujur, dan berjiwa bebas.",
      description: "Dinaungi oleh Jupiter, planet ekspansi dan kebijaksanaan, Sagitarius adalah pencari kebenaran sejati. Mereka mencintai kebebasan, perjalanan lintas budaya, dan eksplorasi gagasan besar yang memperluas cakrawala hidup."
    },
    {
      name: "Capricorn",
      symbol: "♑",
      date: "22 Desember – 19 Januari",
      element: "Tanah",
      planet: "Saturnus",
      image: "https://upload.wikimedia.org/wikipedia/commons/7/76/Capricornus_constellation_map.svg",
      traits: "Disiplin, ambisius, bertanggung jawab, sabar, dan strategis.",
      description: "Di bawah bimbingan Saturnus, planet waktu dan struktur, Capricorn memahami bahwa pencapaian besar dibangun selangkah demi selangkah. Mereka tangguh menghadapi rintangan, realistis, dan memiliki integritas tinggi dalam membangun warisan jangka panjang."
    },
    {
      name: "Aquarius",
      symbol: "♒",
      date: "20 Januari – 18 Februari",
      element: "Udara",
      planet: "Uranus & Saturnus",
      image: "https://upload.wikimedia.org/wikipedia/commons/9/9c/Aquarius_constellation_map.svg",
      traits: "Inovatif, independen, visioner, humanis, dan orisinal.",
      description: "Aquarius adalah sang pembawa air pengetahuan bagi kemanusiaan. Dipengaruhi oleh Uranus yang revolusioner, mereka berpikir jauh ke depan, menghargai orisinalitas, dan sering membawa ide-ide progresif yang mendobrak tradisi lama."
    },
    {
      name: "Pisces",
      symbol: "♓",
      date: "19 Februari – 20 Maret",
      element: "Air",
      planet: "Neptunus",
      image: "https://upload.wikimedia.org/wikipedia/commons/2/21/Pisces_constellation_map.svg",
      traits: "Empatik, imajinatif, artistik, pemaaf, dan spiritual.",
      description: "Sebagai zodiak terakhir, Pisces merangkum seluruh spektrum pengalaman emosional dan spiritual manusia. Dinaungi oleh Neptunus, mereka memiliki empati tanpa batas, daya imajinasi tinggi, dan kepekaan artistik yang mendalam."
    }
  ]
  
  if (typeof Lenis !== "undefined") {
    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });

    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute("href"));
      if (target) {
        if (lenis) lenis.scrollTo(target);
        else target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  const grid = document.getElementById("zodiac-grid");
  const filterButtons = document.querySelectorAll(".filter-btn");

  function renderCards(filter = "all") {
    if (!grid) return;
    grid.innerHTML = "";

    const filtered = filter === "all"
      ? zodiacData
      : zodiacData.filter((z) => z.element.toLowerCase() === filter.toLowerCase());

    filtered.forEach((item) => {
      const card = document.createElement("article");
      card.className = "zodiac-card";
      card.innerHTML = `
        <div class="card-image-box">
          <img src="${item.image}" alt="Peta Rasi Bintang ${item.name}" loading="lazy" />
          <span class="card-symbol">${item.symbol}</span>
        </div>
        <div class="card-content">
          <span class="card-date">${item.date}</span>
          <h3 class="card-title">${item.name}</h3>
          <div class="card-element">Elemen ${item.element} • Planet ${item.planet}</div>
          <p class="card-excerpt">${item.description}</p>
        </div>
      `;

      card.addEventListener("mouseenter", () => {
        if (window.MotionLib && window.MotionLib.animate) {
          window.MotionLib.animate(
            card,
            { y: -8, borderColor: "rgba(212, 175, 55, 0.85)" },
            { duration: 0.25 }
          );
        }
      });

      card.addEventListener("mouseleave", () => {
        if (window.MotionLib && window.MotionLib.animate) {
          window.MotionLib.animate(
            card,
            { y: 0, borderColor: "rgba(212, 175, 55, 0.25)" },
            { duration: 0.25 }
          );
        }
      });

      card.addEventListener("click", () => openModal(item));
      grid.appendChild(card);
    });


    if (typeof gsap !== "undefined") {
      gsap.fromTo(
        ".zodiac-card",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "transform"
        }
      );
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const selectedElement = btn.getAttribute("data-element");
      renderCards(selectedElement);

      const section = document.getElementById("zodiac-section");
      if (section) {
        if (lenis) lenis.scrollTo(section, { offset: -70 });
        else section.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  if (typeof gsap !== "undefined") {
    if (typeof ScrollTrigger !== "undefined") gsap.registerPlugin(ScrollTrigger);
    const tl = gsap.timeline();
    tl.from(".subtitle", { opacity: 0, y: 20, duration: 0.6 })
      .from(".hero-title", { opacity: 0, y: 30, duration: 0.8, ease: "power4.out" }, "-=0.3")
      .from(".hero-desc", { opacity: 0, y: 20, duration: 0.6 }, "-=0.4")
      .from(".cta-btn", { opacity: 0, scale: 0.9, duration: 0.4 }, "-=0.2");
  }

  renderCards("all");

  const modal = document.getElementById("zodiac-modal");
  const modalCard = document.querySelector(".modal-card");
  const closeModalBtn = document.getElementById("close-modal");

  function openModal(item) {
    document.getElementById("modal-img").src = item.image;
    document.getElementById("modal-date").textContent = item.date;
    document.getElementById("modal-name").textContent = `${item.symbol} ${item.name}`;
    document.getElementById("modal-element").textContent = item.element;
    document.getElementById("modal-planet").textContent = item.planet;
    document.getElementById("modal-symbol").textContent = item.symbol;
    document.getElementById("modal-desc").textContent = item.description;
    document.getElementById("modal-traits").textContent = item.traits;

    modal.classList.add("open");
    if (lenis) lenis.stop();

    if (window.MotionLib && window.MotionLib.animate) {
      window.MotionLib.animate(
        modalCard,
        { opacity: [0, 1], scale: [0.92, 1], y: [20, 0] },
        { duration: 0.3 }
      );
    }
  }

  function closeModal() {
    modal.classList.remove("open");
    if (lenis) lenis.start();
  }

  if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  const canvas = document.getElementById("starfield");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let stars = [];

    function initStars() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      stars = Array.from({ length: 110 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.4,
        alpha: Math.random()
      }));
    }

    function drawStars() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach((s) => {
        s.alpha += (Math.random() - 0.5) * 0.03;
        s.alpha = Math.max(0.15, Math.min(0.9, s.alpha));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(243, 229, 171, ${s.alpha})`;
        ctx.fill();
      });
      requestAnimationFrame(drawStars);
    }

    window.addEventListener("resize", initStars);
    initStars();
    drawStars();
  }
});