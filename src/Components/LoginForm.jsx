import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Simulación de usuarios
  const usuarios = [
    { email: "usuario@gmail.com", password: "123456", role: "usuario" },
    { email: "vendedor@gmail.com", password: "123456", role: "vendedor" },
  ];

  const handleLogin = (e) => {
    e.preventDefault();

    const found = usuarios.find(
      (u) => u.email === email && u.password === password
    );

    if (!found) {
      setError("Correo o contraseña incorrectos");
      return;
    }

    localStorage.setItem("user", JSON.stringify(found));

    navigate("/dashboard");
  };

  return (
    <div className="login-card">
      <h2 className="login-title">Iniciar Sesión</h2>

      <form onSubmit={handleLogin} className="login-form">
        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="login-input"
          required
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="login-input"
          required
        />

        {error && <p className="login-error">{error}</p>}

        <button type="submit" className="login-btn">
          Entrar
        </button>
      </form>
    </div>
  );
}