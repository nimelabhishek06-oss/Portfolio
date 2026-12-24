// Add your actual profile URLs here when available.
const socialProfiles = {
  GitHub: "https://github.com/nimelabhishek06-oss",
  LinkedIn: "https://www.linkedin.com/in/abhishek-nimel-81117536b/",
  LeetCode: "https://leetcode.com/u/Abhishek_Nimel/",
  Instagram: "https://www.instagram.com/abhi013.exe/"
};

Object.entries(socialProfiles).forEach(([name,url]) => {
  if (!/^https:\/\//i.test(url)) return;
  const link = document.createElement("a");
  link.href=url; link.target="_blank"; link.rel="noopener noreferrer";
  const icon=document.createElement("span");
  icon.className="social-icon social-icon-"+name.toLowerCase();
  icon.setAttribute("aria-hidden","true");
  const label=document.createElement("span"); label.textContent=name;
  link.append(icon,label);
  document.getElementById("social-links").append(link);
});
const menu = document.querySelector(".menu-toggle"), nav = document.getElementById("navigation");
menu.addEventListener("click", () => {
  const open = nav.classList.toggle("open"); menu.setAttribute("aria-expanded",String(open));
  menu.querySelector("span").textContent = open ? "−" : "＋";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open"); menu.setAttribute("aria-expanded","false"); menu.querySelector("span").textContent="＋";
}));
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
    if(entry.isIntersecting) { entry.target.classList.add("is-visible"); reveal.unobserve(entry.target); }
  }), {threshold:0.1});
  document.querySelectorAll(".section-heading,.skill-card,.about-layout,.contact-section > h2").forEach((el,i) => {
    el.style.setProperty("--delay", (el.classList.contains("skill-card") ? i%3*60 : 0)+"ms");
    el.classList.add("reveal"); reveal.observe(el);
  });
}
