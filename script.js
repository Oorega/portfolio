/* ---------- Theme toggle ---------- */
const themeBtn = document.getElementById("theme-btn");
const savedTheme = localStorage.getItem("theme");

function applyThemeIcon(){
    themeBtn.textContent = document.body.classList.contains("light") ? "☀️" : "🌙";
}

if(savedTheme === "light"){
    document.body.classList.add("light");
}
else if(!savedTheme && window.matchMedia("(prefers-color-scheme: light)").matches){
    document.body.classList.add("light");
}
applyThemeIcon();

themeBtn.addEventListener("click", ()=>{
    document.body.classList.toggle("light");
    localStorage.setItem("theme", document.body.classList.contains("light") ? "light" : "dark");
    applyThemeIcon();
});

/* ---------- Mobile nav ---------- */
const navToggle = document.getElementById("nav-toggle");
const nav = document.getElementById("nav");

navToggle.addEventListener("click", ()=>{
    const isOpen = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", isOpen);
});

nav.querySelectorAll("a").forEach(link=>{
    link.addEventListener("click", ()=>{
        nav.classList.remove("open");
        navToggle.setAttribute("aria-expanded","false");
    });
});

/* ---------- Scroll reveal ---------- */
const revealEls = document.querySelectorAll(".reveal");

if("IntersectionObserver" in window){
    const observer = new IntersectionObserver((entries)=>{
        entries.forEach(entry=>{
            if(entry.isIntersecting){
                entry.target.classList.add("in-view");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

    revealEls.forEach(el=> observer.observe(el));
}
else{
    revealEls.forEach(el=> el.classList.add("in-view"));
}

/* ---------- Footer year ---------- */
const yearEl = document.getElementById("year");
if(yearEl){
    yearEl.textContent = new Date().getFullYear();
}