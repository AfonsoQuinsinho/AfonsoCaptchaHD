import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors({
  origin: "https://afonsoquinsinho.github.io"
}));

const SECRET_KEY = "6LcV3P0rAAAAAMuSU4Qr9KSYTJRZqtum5Jw93Qiz";

app.post("/verify", async (req, res) => {
  const { token, nome } = req.body;
  if (!token) return res.status(400).json({ success: false, error: "Token ausente" });

  try {
    const googleRes = await fetch(`https://www.google.com/recaptcha/api/siteverify?secret=${SECRET_KEY}&response=${token}`, {
      method: "POST"
    });
    const data = await googleRes.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ success: false, error: "Erro ao verificar reCAPTCHA" });
  }
});

app.get("/", (req, res) => res.send("Servidor AfonsoCaptcha ativo."));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor ativo na porta ${PORT}`));
