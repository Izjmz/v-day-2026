const mensajes = [
    "Ese no es 😐",
    "¿Segura?",
    "Piénsalo bien...",
    "Ese no es, otra vez"
  ];
  
  let messageIndex = 0;
  
  function handleNoClick() {
    const botonNo = document.querySelector('.boton-no');
    const botonSi = document.querySelector('.boton-si');
  
    botonNo.textContent = mensajes[messageIndex];
    messageIndex = (messageIndex + 1) % mensajes.length;
  
    const size = parseFloat(getComputedStyle(botonSi).fontSize);
    botonSi.style.fontSize = `${size * 1.25}px`;
  
    botonNo.style.position = "relative";
    botonNo.style.left = `${Math.random() * 80 - 40}px`;
  }
  
  function handleYesClick() {
    window.location.href = "yes_page.html";
  }