// ===== Réglages du tunnel Fuyuka : à remplir une seule fois =====
window.FY = {
  // Formulaire d'inscription Brevo (URL d'action du formulaire, du type https://xxxx.sibforms.com/serve/...)
  // Vide = le guide se télécharge directement, sans enregistrer l'email.
  FORM_URL: "",
  // Liens de paiement (Payhip, Lemon Squeezy, Stripe Payment Links...)
  EBOOK_PAY: "",      // ebook « Le glow up japonais », 9 €
  PACK_PAY: "",       // ebook + « Un intérieur qui apaise », 12 €
  INTERIEUR_PAY: "",  // « Un intérieur qui apaise » seul, 4 €
  APP: "https://fuyuka.fuyukaglow.workers.dev/"
};
// Affiche un rappel si un lien n'est pas encore réglé
document.addEventListener("DOMContentLoaded",()=>{
  document.querySelectorAll("[data-pay]").forEach(a=>{ const u=FY[a.dataset.pay]; if(u) a.href=u; else { a.href="#"; a.addEventListener("click",e=>{ e.preventDefault(); const t=document.getElementById("todo"); if(t){ t.style.display="block"; t.scrollIntoView({behavior:"smooth",block:"center"}); } }); } });
});
