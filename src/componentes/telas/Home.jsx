import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Row, Col, Card } from 'react-bootstrap';
import { getJogosAPI } from '../../servicos/JogoServico';
import { getEquipesAPI } from '../../servicos/EquipeServico';
import { getJogadoresAPI } from '../../servicos/JogadorServico';
import { getUsuario } from '../../seguranca/Autenticacao';

function Home() {

    const usuario = getUsuario();

    const [totalJogos, setTotalJogos] = useState(0);
    const [totalEquipes, setTotalEquipes] = useState(0);
    const [totalJogadores, setTotalJogadores] = useState(0);

    const recuperaTotais = async () => {
        try {
            const jogos = await getJogosAPI();
            const equipes = await getEquipesAPI();
            const jogadores = await getJogadoresAPI();
            setTotalJogos(Array.isArray(jogos) ? jogos.length : 0);
            setTotalEquipes(Array.isArray(equipes) ? equipes.length : 0);
            setTotalJogadores(Array.isArray(jogadores) ? jogadores.length : 0);
        } catch (err) {
            console.log(err);
        }
    }

    useEffect(() => {
        // os totais só podem ser buscados por quem está logado
        if (usuario) {
            recuperaTotais();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // usuário não logado: mostra só a apresentação e os botões
    if (!usuario) {
        return (
            <div className="container py-4">
                <h1>Arena Games</h1>
                <p className="text-muted">
                    Sistema para cadastrar jogos, equipes e jogadores de e-sports.
                </p>
                <p>Para acessar os cadastros, faça login ou crie a sua conta.</p>
                <Link to="/login" className="btn btn-primary me-2">Login</Link>
                <Link to="/cadastro" className="btn btn-outline-primary">Criar conta</Link>
            </div>
        );
    }

    return (
        <div className="container py-4">
            <h1>Arena Games</h1>
            <p className="text-muted">
                Olá, {usuario.nome}! Sistema para cadastrar jogos, equipes e jogadores de e-sports.
            </p>
            <Row className="g-3">
                <Col xs={12} md={4}>
                    <Card className="text-center">
                        <Card.Body>
                            <Card.Title><i className="bi bi-joystick"></i> Jogos</Card.Title>
                            <h2>{totalJogos}</h2>
                            <Link to="/privado/jogos">Ver jogos</Link>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xs={12} md={4}>
                    <Card className="text-center">
                        <Card.Body>
                            <Card.Title><i className="bi bi-people"></i> Equipes</Card.Title>
                            <h2>{totalEquipes}</h2>
                            <Link to="/privado/equipes">Ver equipes</Link>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xs={12} md={4}>
                    <Card className="text-center">
                        <Card.Body>
                            <Card.Title><i className="bi bi-person-badge"></i> Jogadores</Card.Title>
                            <h2>{totalJogadores}</h2>
                            <Link to="/privado/jogadores">Ver jogadores</Link>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </div>
    );
}

export default Home;
