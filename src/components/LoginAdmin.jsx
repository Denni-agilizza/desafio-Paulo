import { useState } from 'react';

export default function LoginAdmin({ onLogin }) {
  const [login, setLogin] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setErro('');
    setCarregando(true);

    window.setTimeout(() => {
      if (login === 'Admin' && senha === '123') {
        onLogin();
      } else {
        setErro('Login ou senha incorretos');
        setSenha('');
      }

      setCarregando(false);
    }, 300);
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Painel administrativo</h1>
        <p className="login-subtitle">Acesse o gerenciamento de produtos em /admin</p>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="login">Usuario</label>
            <input
              autoComplete="username"
              disabled={carregando}
              id="login"
              onChange={(event) => setLogin(event.target.value)}
              placeholder="Digite seu usuario"
              type="text"
              value={login}
            />
          </div>

          <div className="form-group">
            <label htmlFor="senha">Senha</label>
            <input
              autoComplete="current-password"
              disabled={carregando}
              id="senha"
              onChange={(event) => setSenha(event.target.value)}
              placeholder="Digite sua senha"
              type="password"
              value={senha}
            />
          </div>

          {erro && <div className="login-erro">{erro}</div>}

          <button className="login-btn" disabled={carregando} type="submit">
            {carregando ? 'Entrando...' : 'Entrar'}
          </button>
        </form>

        <p className="login-hint">Acesso de teste: Admin / 123</p>
      </div>
    </div>
  );
}
