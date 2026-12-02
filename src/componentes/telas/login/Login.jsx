import { useState, useEffect } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { gravaAutenticacao, getToken } from '../../../seguranca/Autenticacao';
import Carregando from '../../comuns/Carregando';
import Alerta from '../../comuns/Alerta';
import CampoEntrada from '../../comuns/CampoEntrada';
import { GoogleLogin } from '@react-oauth/google';

function Login() {

    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [alerta, setAlerta] = useState({ status: "", message: "" });
    const [autenticado, setAutenticado] = useState(false);
    const [carregando, setCarregando] = useState(false);

    const acaoLogin = async e => {

        e.preventDefault();

        try {
            const body = {
                email: email,
                senha: senha
            };
            setCarregando(true);
            await fetch(`${process.env.REACT_APP_ENDERECO_API}/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            }).then(response => response.json())
                .then(json => {
                    if (json.auth === false) {
                        setAlerta({ status: "error", message: json.message })
                    }
                    if (json.auth === true) {
                        setAutenticado(true);
                        gravaAutenticacao(json);
                    }
                });
        } catch (err) {
            console.error(err.message);
            setAlerta({ status: "error", message: err.message })
        } finally {
            setCarregando(false);
        }
    };

    // Login com Google: o Google devolve um token (credential),
    // que é enviado para a nossa API conferir e gerar o nosso JWT
    const acaoLoginGoogle = async (respostaGoogle) => {
        try {
            setCarregando(true);
            const response = await fetch(`${process.env.REACT_APP_ENDERECO_API}/login/google`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ credential: respostaGoogle.credential }),
            });
            const json = await response.json();
            if (json.auth === true) {
                gravaAutenticacao(json);
                setAutenticado(true);
            } else {
                setAlerta({ status: "error", message: json.message });
            }
        } catch (err) {
            setAlerta({ status: "error", message: err.message });
        } finally {
            setCarregando(false);
        }
    };

    useEffect(() => {
        try {
            const token = getToken();
            if (token != null) {
                setAutenticado(true);
            }
        } catch (err) {
            setAlerta({ status: "error", message: err != null ? err.message : "" });
        }
    }, []);

    if (autenticado === true) {
        return <Navigate to="/privado" />
    }

    return (
        <div className="container py-4">
            <div className="row justify-content-center">
                <div className="col-12 col-md-6">
                    <Carregando carregando={carregando}>
                        <Alerta alerta={alerta} />
                        <form onSubmit={acaoLogin}>
                            <h1 className="h3 mb-3">Login de usuário</h1>
                            <CampoEntrada value={email}
                                id="txtEmail" name="email" label="Email"
                                tipo="email" onchange={e => setEmail(e.target.value)}
                                msgvalido="Email OK" msginvalido="Informe o email"
                                requerido={true} readonly={false}
                                maxCaracteres={50} />
                            <CampoEntrada value={senha}
                                id="txtSenha" name="senha" label="Senha"
                                tipo="password" onchange={e => setSenha(e.target.value)}
                                msgvalido="Senha OK" msginvalido="Informe a senha"
                                requerido={true} readonly={false}
                                maxCaracteres={40} />
                            <button className="w-100 btn btn-lg btn-primary" type="submit">Efetuar login</button>
                        </form>
                        {/* botão do Google só aparece se o Client ID estiver configurado */}
                        {process.env.REACT_APP_GOOGLE_CLIENT_ID &&
                            <div className="d-flex flex-column align-items-center mt-3">
                                <span className="text-muted mb-2">ou</span>
                                <GoogleLogin
                                    onSuccess={acaoLoginGoogle}
                                    onError={() => setAlerta({ status: "error", message: "Erro ao entrar com o Google" })}
                                    text="signin_with" locale="pt-BR" />
                            </div>
                        }
                        <p className="text-center mt-3">
                            Não tem conta? <Link to="/cadastro">Criar conta</Link>
                        </p>
                    </Carregando>
                </div>
            </div>
        </div>
    )
}

export default Login;
