// Add your verified WhatsApp number below in international format without + or spaces.
const WHATSAPP_NUMBER = "REPLACE_WITH_VERIFIED_NUMBER";
document.getElementById("year")?.replaceChildren(String(new Date().getFullYear()));
const toggle=document.querySelector(".menu-toggle");
toggle?.addEventListener("click",()=>{const nav=document.querySelector(".nav");const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
document.getElementById("enquiry-form")?.addEventListener("submit",e=>{
  e.preventDefault();
  if(!/^\d{10,15}$/.test(WHATSAPP_NUMBER)){alert("Website setup pending: add your verified WhatsApp number in script.js first.");return;}
  const d=new FormData(e.currentTarget);
  const message=`MS CONSTRUCTION Website Enquiry\nName: ${d.get("name")}\nPhone: ${d.get("phone")}\nCity: ${d.get("city")}\nService: ${d.get("service")}\nDetails: ${d.get("details")}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,"_blank","noopener");
});