document.addEventListener("DOMContentLoaded", () => {
    const lazyImages = document.querySelectorAll(".lazy");
  
    const lazyLoad = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src; // Substitui o data-src pelo src
          img.onload = () => {
            img.classList.add("loaded"); // Adiciona a classe 'loaded' para a animação
          };
          observer.unobserve(img); // Para de observar a imagem
        }
      });
    };
  
    const observer = new IntersectionObserver(lazyLoad, {
      root: null, // Observa o viewport
      rootMargin: "0px",
      threshold: 0.1, // Carrega quando 10% da imagem está visível
    });
  
    lazyImages.forEach((img) => observer.observe(img));
  });
  
  