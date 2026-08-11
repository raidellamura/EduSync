import React, { useState } from "react";
import { Form, Button } from "react-bootstrap";
import "./login.css";
import logo from "../../assets/logo.png";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [lembrar, setLembrar] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aqui entra a chamada de login (API, auth, etc.)
    console.log({ email, senha, lembrar });
    navigate("/dashboard");
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-card__logo">
          <img src={logo} alt="Edusync" className="login-card__logo-img" />
        </div>

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="loginEmail">
            <Form.Label className="login-card__label">E-mail</Form.Label>
            <Form.Control
              type="email"
              placeholder="Digite seu email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="login-card__input"
              required
            />
          </Form.Group>

          <Form.Group className="mb-2" controlId="loginSenha">
            <Form.Label className="login-card__label">Senha</Form.Label>
            <Form.Control
              type="password"
              placeholder="Digite sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              className="login-card__input"
              required
            />
          </Form.Group>

          <div className="login-card__row mb-3">
            <Form.Check
              type="checkbox"
              id="lembrarSenha"
              label="Lembrar senha?"
              checked={lembrar}
              onChange={(e) => setLembrar(e.target.checked)}
              className="login-card__checkbox"
            />
            {/* era <a href="#esqueci">, não navegava de verdade */}
            <Link to="/esqueci-senha" className="login-card__link">
              Esqueceu sua senha?
            </Link>
          </div>

          <Button type="submit" className="login-card__submit w-100">
            Entrar na Plataforma
          </Button>

          <p className="login-card__signup">
            Ainda não tem uma conta?{" "}
            <Link to="/Cadastro">Cadastre-se e comece agora!</Link>
          </p>
        </Form>
      </div>
    </div>
  );
}
