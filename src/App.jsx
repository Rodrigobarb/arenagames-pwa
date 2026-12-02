import { createBrowserRouter, RouterProvider } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './index.css';
import MenuPublico from "./componentes/MenuPublico";
import MenuPrivado from "./componentes/MenuPrivado";
import Home from "./componentes/telas/Home";
import Sobre from "./componentes/telas/Sobre";
import Login from "./componentes/telas/login/Login";
import CadastroUsuario from "./componentes/telas/usuario/CadastroUsuario";
import MeusDados from "./componentes/telas/usuario/MeusDados";
import Jogo from "./componentes/telas/jogo/Jogo";
import Equipe from "./componentes/telas/equipe/Equipe";
import Jogador from "./componentes/telas/jogador/Jogador";

const router = createBrowserRouter([
  {
    // rotas públicas (sem login)
    path: "/",
    element: <MenuPublico />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "sobre",
        element: <Sobre />
      },
      {
        path: "login",
        element: <Login />
      },
      {
        path: "cadastro",
        element: <CadastroUsuario />
      }
    ]
  },
  {
    // rotas privadas (os componentes usam o WithAuth)
    path: "/privado",
    element: <MenuPrivado />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "sobre",
        element: <Sobre />
      },
      {
        path: "jogos",
        element: <Jogo />
      },
      {
        path: "equipes",
        element: <Equipe />
      },
      {
        path: "jogadores",
        element: <Jogador />
      },
      {
        path: "meusdados",
        element: <MeusDados />
      }
    ]
  }
]);

function App() {
  return (
    <RouterProvider router={router} />
  );
}

export default App;
