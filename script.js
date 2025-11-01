document.getElementById("captcha-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const token = grecaptcha.getResponse();
  if (!token) {
    document.getElementById("resultado").innerText = "Por favor complete o reCAPTCHA.";
    return;
  }

  const nome = document.getElementById("nome").value;
  try {
    const response = await fetch("https://afonsocaptcha.onrender.com/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, nome })
    });

    const data = await response.json();
    document.getElementById("resultado").innerText = data.success
      ? "✅ Captcha validado com sucesso!"
      : "❌ Falha ao validar Captcha.";
  } catch (err) {
    document.getElementById("resultado").innerText = "Erro ao conectar ao servidor.";
  }
});
