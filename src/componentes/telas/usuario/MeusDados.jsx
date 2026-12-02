import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import WithAuth from '../../../seguranca/WithAuth';
import { gravaAutenticacao } from '../../../seguranca/Autenticacao';
import { getMeusDadosAPI, alteraMeusDadosAPI } from '../../../servicos/UsuarioServico';
import Alerta from '../../comuns/Alerta';
import Carregando from '../../comuns/Carregando';
import CampoEntrada from '../../comuns/CampoEntrada';

// Tela onde o usuário logado vê e altera somente os SEUS dados
function MeusDados() {

    let navigate = useNavigate();

    const [usuario, setUsuario] = useState({ email: "", nome: "", telefone: "", tipo: "", senha: "" });
    const [alerta, setAlerta] = useState({ status: "", message: "" });
    const [carregando, setCarregando] = useState(true);

    const recuperaDados = async () => {
        try {
            setCarregando(true);
            const dados = await getMeusDadosAPI();
            if (dados.auth === false) {
                navigate("/login", { replace: true });
                return;
            }
            setUsuario({ ...dados, senha: "" });
            setCarregando(false);
        } catch (err) {
            navigate("/login", { replace: true });
        }
    }

    useEffect(() => {
        recuperaDados();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleChange = (e) => {
        setUsuario({ ...usuario, [e.target.name]: e.target.value });
    }

    const acaoSalvar = async e => {
        e.preventDefault();
        try {
            let retornoAPI = await alteraMeusDadosAPI(usuario);
            setAlerta({ status: retornoAPI.status, message: retornoAPI.message });
            if (retornoAPI.status === "success") {
                // grava o token novo para o nome atualizado aparecer no menu
                gravaAutenticacao({ auth: true, token: retornoAPI.token });
                setUsuario({ ...retornoAPI.objeto, senha: "" });
            }
        } catch (err) {
            navigate("/login", { replace: true });
        }
    }

    return (
        <div className="container py-4">
            <div className="row justify-content-center">
                <div className="col-12 col-md-6">
                    <h1 className="h3 mb-3"><i className="bi bi-person-circle"></i> Meus dados</h1>
                    <Carregando carregando={carregando}>
                        <Alerta alerta={alerta} />
                        <form onSubmit={acaoSalvar}>
                            <CampoEntrada value={usuario.email}
                                id="txtEmail" name="email" label="Email (não pode ser alterado)"
                                tipo="email" onchange={handleChange} readonly={true} />
                            <CampoEntrada value={usuario.tipo === 'A' ? 'Administrador' : 'Usuário comum'}
                                id="txtTipo" name="tipo" label="Tipo de usuário"
                                tipo="text" onchange={handleChange} readonly={true} />
                            <CampoEntrada value={usuario.nome}
                                id="txtNome" name="nome" label="Nome"
                                tipo="text" onchange={handleChange}
                                requerido={true} readonly={false} maxCaracteres={50} />
                            <CampoEntrada value={usuario.telefone}
                                id="txtTelefone" name="telefone" label="Telefone"
                                tipo="text" onchange={handleChange}
                                requerido={true} readonly={false} maxCaracteres={14} />
                            <CampoEntrada value={usuario.senha}
                                id="txtSenha" name="senha" label="Nova senha (deixe em branco para manter)"
                                tipo="password" onchange={handleChange}
                                requerido={false} readonly={false} maxCaracteres={40} />
                            <button className="w-100 btn btn-lg btn-success" type="submit">Salvar</button>
                        </form>
                    </Carregando>
                </div>
            </div>
        </div>
    )
}

export default WithAuth(MeusDados);
