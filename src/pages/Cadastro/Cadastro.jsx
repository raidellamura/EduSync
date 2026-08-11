import { useState } from "react";
import { Form, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/logo.png";
import "./Cadastro.css";

export default function Cadastro() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [aceitouTermos, setAceitouTermos] = useState(false);
  const [erro, setErro] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setErro("");

    if (!nome || !email || !senha || !confirmarSenha) {
      setErro("Preencha todos os campos para continuar.");
      return;
    }

    if (senha !== confirmarSenha) {
      setErro("As senhas não coincidem.");
      return;
    }

    if (!aceitouTermos) {
      setErro("Você precisa aceitar os termos de uso.");
      return;
    }

    // TODO: troque pela sua chamada real de cadastro (API / contexto de auth)
    console.log("cadastro:", { nome, email, senha });
    navigate("/login");
  };

  return (
    <div className="auth-page auth-page--cadastro">
      <div className="auth-card">
        <div className="auth-logo">
          <img src={logo} alt="EduSync" />
          <div className="auth-logo-text">
            <span className="auth-logo-title">EDUSYNC</span>
            <span className="auth-logo-sub">DESDE 2024</span>
          </div>
        </div>

        <Form onSubmit={handleSubmit} className="auth-form" noValidate>
          {erro && <div className="auth-error">{erro}</div>}

          <Form.Group className="mb-3" controlId="cadastroNome">
            <Form.Label>Nome completo</Form.Label>
            <Form.Control
              type="text"
              placeholder="Digite seu nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              autoComplete="name"
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="cadastroEmail">
            <Form.Label>E-mail</Form.Label>
            <Form.Control
              type="email"
              placeholder="Digite seu email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="cadastroSenha">
            <Form.Label>Senha</Form.Label>
            <Form.Control
              type="password"
              placeholder="Crie uma senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              autoComplete="new-password"
            />
          </Form.Group>

          <Form.Group className="mb-2" controlId="cadastroConfirmarSenha">
            <Form.Label>Confirmar senha</Form.Label>
            <Form.Control
              type="password"
              placeholder="Repita a senha"
              value={confirmarSenha}
              onChange={(e) => setConfirmarSenha(e.target.value)}
              autoComplete="new-password"
            />
          </Form.Group>

          <div className="auth-row">
            <Form.Check
              type="checkbox"
              id="aceitouTermos"
              label="Aceito os termos de uso"
              checked={aceitouTermos}
              onChange={(e) => setAceitouTermos(e.target.checked)}
            />
          </div>

          <Button type="submit" className="auth-btn-primary w-100">
            Criar conta
          </Button>

          <p className="auth-footer-text">
            Já tem uma conta?{" "}
            <Link to="/login" className="auth-link-accent">
              Entrar
            </Link>
          </p>
        </Form>
      </div>
    </div>
  );
}