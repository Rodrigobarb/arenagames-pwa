import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { cadastraUsuarioAPI } from '../../../servicos/UsuarioServico';
import Alerta from '../../comuns/Alerta';
import CampoEntrada from '../../comuns/CampoEntrada';

// Tela pública para o usuário criar o seu login
function CadastroUsuario() {

    let navigate = useNavigate();

    const [usuario, setUsuario] = useState({ nome: "", email: "", telefone: "", senha: "" });
    const [alerta, setAlerta] = useState({ status: "", message: "" });

    const handleChange = (e) => {
        setUsuario({ ...usuario, [e.target.name]: e.target.value });
    }

    const acaoCadastrar = async e => {
        e.preventDefault();
        try {
            let retornoAPI = await cadastraUsuarioAPI(usuario);
            setAlerta({ status: retornoAPI.status, message: retornoAPI.message });
            if (retornoAPI.status === "success") {
                window.alert(retornoAPI.message);
                navigate("/login");
            }
        } catch (err) {
            setAlerta({ status: "error", message: "Erro ao cadastrar: " + err.message });
        }
    }

    return (
        <div className="container py-4">
            <div className="row justify-content-center">
                <div className="col-12 col-md-6">
                    <Alerta alerta={alerta} />
                    <form onSubmit={acaoCadastrar}>
                        <h1 className="h3 mb-3">Criar conta</h1>
                        <CampoEntrada value={usuario.nome}
                            id="txtNome" name="nome" label="Nome"
                            tipo="text" onchange={handleChange}
                            requerido={true} readonly={false} maxCaracteres={50} />
                        <CampoEntrada value={usuario.email}
                            id="txtEmail" name="email" label="Email"
                            tipo="email" onchange={handleChange}
                            requerido={true} readonly={false} maxCaracteres={50} />
                        <CampoEntrada value={usuario.telefone}
                            id="txtTelefone" name="telefone" label="Telefone"
                            tipo="text" onchange={handleChange}
                            requerido={true} readonly={false} maxCaracteres={14} />
                        <CampoEntrada value={usuario.senha}
                            id="txtSenha" name="senha" label="Senha"
                            tipo="password" onchange={handleChange}
                            requerido={true} readonly={false} maxCaracteres={40} />
                        <button className="w-100 btn btn-lg btn-success" type="submit">Cadastrar</button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default CadastroUsuario;
