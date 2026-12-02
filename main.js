const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".global-nav");
menuButton.addEventListener("click",()=>{const open=nav.classList.toggle("is-open");menuButton.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("is-open");menuButton.setAttribute("aria-expanded","false");}));
document.querySelector("#year").textContent=new Date().getFullYear();
const modal=document.querySelector(".project-modal");
const modalImage=modal.querySelector(".modal-image img");
document.querySelectorAll(".work-card").forEach(card=>{
  card.querySelector(".work-image").addEventListener("click",()=>{
    modal.querySelector(".modal-category").textContent=card.dataset.category;
    modal.querySelector(".modal-title").textContent=card.dataset.title.trim();
    modal.querySelector(".modal-description").textContent=card.dataset.description;
    modalImage.src=card.dataset.image;
    modalImage.alt=card.querySelector("img").alt;
    modal.showModal();
  });
});
modal.querySelector(".modal-close").addEventListener("click",()=>modal.close());
modal.addEventListener("click",event=>{if(event.target===modal)modal.close();});
