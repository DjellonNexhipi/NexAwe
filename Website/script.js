document.addEventListener('DOMContentLoaded', () => {
  let ndryshon = document.getElementById('ndryshon');
 const fjaliteTeknologjike = [
  "Inovacion për të ardhmen tuaj digjitale. <span class='bardh'>E ardhmja është tani.</span>",
  "Zgjidhje teknologjike të thjeshta dhe efikase. <span class='bardh'>Efikasitet maksimal.</span>",
  "Fuqizojmë bizneset me teknologji inteligjente. <span class='bardh'>Suksesi juaj.</span>",
  "Partneri juaj në transformimin digjital. <span class='bardh'>Bashkë për të ardhmen.</span>",
  "Ndërtojmë teknologjinë e së nesërmes sot. <span class='bardh'>Sot është momenti.</span>",
  "Krijimtari teknologjike për sfida reale. <span class='bardh'>Zgjidhje të vërteta.</span>",
  "Lidhim idetë me teknologjinë më të mirë. <span class='bardh'>Inovacion në çdo hap.</span>",
  "Ekspertizë në zhvillim web dhe software. <span class='bardh'>Profesionalizëm i garantuar.</span>",
  "Rritje përmes inovacionit të vazhdueshëm. <span class='bardh'>Zhvillim pa kufij.</span>",
  "Mbështetje dhe shërbime teknologjike të besueshme. <span class='bardh'>Gjithmonë pranë jush.</span>",
  "Zgjidhje të personalizuara për nevojat tuaja. <span class='bardh'>Një qasje unike.</span>",
  "Teknologji e avancuar në shërbim tuajin. <span class='bardh'>Inovacion i vazhdueshëm.</span>",
  "Transformojmë idetë në realitete digjitale. <span class='bardh'>E ardhmja krijohet këtu.</span>",
  "Eksperienca digjitale në nivel të lartë. <span class='bardh'>Përvoja që bën diferencën.</span>",
  "Integrim i lehtë, rezultate të fuqishme. <span class='bardh'>Suksesi është garanci.</span>"
];

ndryshon.innerHTML = fjaliteTeknologjike[0];
  let i = 0;
  setInterval(() => {
    ndryshon.innerHTML = fjaliteTeknologjike[i];
    i++;
    if(i >= fjaliteTeknologjike.length) i = 0;
  }, 2000);
});
let header=document.querySelector('.header');
function handleScrollChange(onScrollDown, onScrollUp) {
  let lastScrollY = window.scrollY;

  window.addEventListener('scroll', () => {
    let currentScrollY = window.scrollY;

    if (currentScrollY > lastScrollY) {
      // Scroll poshtë
      onScrollDown();
    } else if (currentScrollY < lastScrollY) {
      // Scroll lart
      onScrollUp();
    }
    lastScrollY = currentScrollY;
  });
}
handleScrollChange(
  () => {
    header.style.backgroundColor="transparent"
  },
  () => {
    header.style.backgroundColor="#0000FFA1"
  }
);

 const btn = document.getElementById('button');

document.getElementById('form')
 .addEventListener('submit', function(event) {
   event.preventDefault();

   btn.value = 'Duke derguar...';

   const serviceID = 'service_197536j';
   const templateID = 'template_ab9szbl';

   emailjs.sendForm(serviceID, templateID, this)
    .then(() => {
      btn.value = 'U dergua';
      alert('Sent!');
    }, (err) => {
      btn.value = 'U dergua';
      alert(JSON.stringify(err));
    });
});