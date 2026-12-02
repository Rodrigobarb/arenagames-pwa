import { Navigate } from "react-router-dom";
import { getToken } from "./Autenticacao";

const WithAuth = (Component) => {

    const AuthRoute = () => {
        let isAuth = false;
        try {
            isAuth = getToken() ? true : false;
        } catch (err) {
            isAuth = false;
        }
        if (isAuth) {
            return <Component />;
        } else {
            return <Navigate to="/login" />;
        }
    };

    return AuthRoute;
};

export default WithAuth;
