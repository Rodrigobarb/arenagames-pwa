import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { NavLink, Outlet } from 'react-router-dom';

// Logo do IFSul (imagem do site oficial do campus)
const logoIfsul = 'https://passofundo.ifsul.edu.br/templates/padraogoverno01/img/img_logo_ifsul.png';

// Menu de quem ainda não fez login
function MenuPublico() {
    return (
        <div>
            <Navbar expand="lg" variant="dark" className="menu-ifsul">
                <Container>
                    <NavLink className="navbar-brand d-flex align-items-center gap-2" to="/">
                        <img src={logoIfsul} alt="IFSul" height="40" />
                        <span className="d-none d-sm-inline">| Arena Games</span>
                    </NavLink>
                    <Navbar.Toggle aria-controls="menu-publico" />
                    <Navbar.Collapse id="menu-publico">
                        <Nav className="me-auto">
                            <NavLink className="nav-link" to="/" end>Home</NavLink>
                            <NavLink className="nav-link" to="/sobre">Sobre...</NavLink>
                        </Nav>
                        <Nav>
                            <NavLink className="nav-link" to="/cadastro">Criar conta</NavLink>
                            <NavLink className="nav-link" to="/login">Login</NavLink>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
            <Outlet />
            <footer className="text-center text-muted small py-3">
                Arena Games - Trabalho de Programação para Web - IFSul Câmpus Passo Fundo
            </footer>
        </div>
    );
}

export default MenuPublico;
