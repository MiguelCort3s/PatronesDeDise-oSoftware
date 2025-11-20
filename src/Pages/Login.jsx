import "../Styles/login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Usuarios simulados
  const usuarios = [
    { email: "usuario@gmail.com", password: "123456", role: "usuario" },
    { email: "vendedor@gmail.com", password: "654321", role: "admin" }
  ];

  const handleLogin = () => {
    const found = usuarios.find(
      (u) => u.email === email && u.password === password
    );

    if (!found) {
      setError("Correo o contraseña incorrectos");
      return;
    }

    // Guarda en localStorage
    localStorage.setItem("user", JSON.stringify(found));

    // Redirige según rol
    if (found.role === "usuario") {
      navigate("/dashboard");
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">

        {/* LOGO */}
        <img
          src="/Icons/Logo.png"
          alt="Logo"
          className="login-logo"
        />

        <h2 className="login-title">CAMISETA FUTBOLERA</h2>
        <hr className="login-divider" />

        <p className="login-subtitle">
          Inicias sesión para comprar, vender y tener <br /> una mejor experiencia
        </p>

        {/* EMAIL */}
        <div className="input-group">
          <img src="/Icons/User.png" className="input-icon" />
          <input
            type="text"
            placeholder="Correo o teléfono"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* PASSWORD */}
        <div className="input-group">
          <img src="/Icons/lock.png" className="input-icon" />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {/* ERROR */}
        {error && <p className="login-error">{error}</p>}

        {/* BOTONES */}
        <button className="btn-login" onClick={handleLogin}>
          Iniciar Sesión
        </button>

        <button className="btn-admin" onClick={handleLogin}>
          Iniciar Sesión admin
        </button>

        <p className="recover-text">¿Olvidaste tu contraseña?</p>
        <a className="recover-link" href="#">Recupérala aquí</a>

      </div>
    </div>
  );
}