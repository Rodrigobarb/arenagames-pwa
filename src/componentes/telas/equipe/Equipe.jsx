import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import WithAuth from '../../../seguranca/WithAuth';
import { logout } from '../../../seguranca/Autenticacao';
import EquipeContext from './EquipeContext';
import { getEquipesAPI, getEquipePorIdAPI, deleteEquipePorIdAPI, cadastraEquipeAPI } from '../../../servicos/EquipeServico';
import Tabela from './Tabela';
import Formulario from './Formulario';
import Carregando from '../../comuns/Carregando';
import { getJogosAPI } from '../../../servicos/JogoServico';


function Equipe() {

    let navigate = useNavigate();

    const [alerta, setAlerta] = useState({ status: "", message: "" });
    const [listaObjetos, setListaObjetos] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [editar, setEditar] = useState(false);
    const [exibirForm, setExibirForm] = useState(false);

    const objetoVazio = {
        id: 0,
        nome: "",
        sigla: "",
        cidade: "",
        jogo: ""
    };
    const [objeto, setObjeto] = useState(objetoVazio);

    const recuperaEquipes = async () => {
        try {
            setCarregando(true);
            const lista = await getEquipesAPI();
            // se a API recusou o token (inválido ou expirado), volta para o login
            if (lista.auth === false) {
                logout();
                navigate("/login", { replace: true });
                return;
            }
            setListaObjetos(Array.isArray(lista) ? lista : []);
            setCarregando(false);
        } catch (err) {
            // tratamento para ir para a tela de login em caso de erro
            navigate("/login", { replace: true });
        }
    }

    const remover = async id => {
        if (window.confirm('Deseja remover esta equipe?')) {
            try {
                let retornoAPI = await deleteEquipePorIdAPI(id);
                setAlerta({ status: retornoAPI.status, message: retornoAPI.message });
                // se a API não deixou remover, mostra um alerta na tela
                if (retornoAPI.status === 'error') {
                    window.alert(retornoAPI.message);
                }
                recuperaEquipes();
            } catch (err) {
                navigate("/login", { replace: true });
            }
        }
    }

    // lista de jogos para o select da chave estrangeira
    const [listaJogos, setListaJogos] = useState([]);

    const recuperaJogos = async () => {
        try {
            const lista = await getJogosAPI();
            setListaJogos(Array.isArray(lista) ? lista : []);
        } catch (err) {
            navigate("/login", { replace: true });
        }
    }

    useEffect(() => {
        recuperaEquipes();
        recuperaJogos();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const novoObjeto = () => {
        setEditar(false);
        setAlerta({ status: "", message: "" });
        setObjeto(objetoVazio);
        setExibirForm(true);
    }

    const editarObjeto = async id => {
        try {
            setObjeto(await getEquipePorIdAPI(id));
            setEditar(true);
            setAlerta({ status: "", message: "" });
            setExibirForm(true);
        } catch (err) {
            navigate("/login", { replace: true });
        }
    }

    const acaoCadastrar = async e => {
        e.preventDefault();
        const metodo = editar ? "PUT" : "POST";
        try {
            let retornoAPI = await cadastraEquipeAPI(objeto, metodo);
            setAlerta({ status: retornoAPI.status, message: retornoAPI.message });
            if (retornoAPI.status === "success") {
                setObjeto(retornoAPI.objeto);
                if (!editar) {
                    setEditar(true);
                }
            }
        } catch (err) {
            // tratamento para ir para a tela de login em caso de erro
            navigate("/login", { replace: true });
        }
        recuperaEquipes();
    }

    const handleChange = (e) => {
        const name = e.target.name;
        const value = e.target.value;
        setObjeto({ ...objeto, [name]: value });
    }

    return (
        <EquipeContext.Provider value={
            {
                listaObjetos, alerta, remover, objeto, editarObjeto,
                acaoCadastrar, handleChange, novoObjeto, exibirForm, setExibirForm, listaJogos
            }
        }>
            <Carregando carregando={carregando}>
                <Tabela />
            </Carregando>
            <Formulario />
        </EquipeContext.Provider>
    );
}

// só renderiza se o usuário estiver autenticado
export default WithAuth(Equipe);
