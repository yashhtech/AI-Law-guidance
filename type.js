function toggleSection(header) {
    const section = header.parentElement;
    section.classList.toggle('active');
  }
  
  function filterSections() {
    const input = document.getElementById('searchInput').value.toLowerCase();
    const sections = document.querySelectorAll('section');
  
    sections.forEach(section => {
      const text = section.innerText.toLowerCase();
      section.style.display = text.includes(input) ? 'block' : 'none';
    });
  }
  
  window.onscroll = () => {
    document.getElementById("topBtn").style.display =
      window.scrollY > 200 ? "block" : "none";
  };
  
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  