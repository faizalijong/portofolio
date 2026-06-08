const toggle = document.getElementById("toggle");

toggle.onclick = () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    toggle.innerText = "☀️";
  } else {
    toggle.innerText = "🌙";
  }
}
AOS.init({
  duration:1200,
  once:true,
  easing:'ease-in-out'
}
);