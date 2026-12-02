import { getToken } from '../seguranca/Autenticacao';

export const getJogadoresAPI = async () => {
    const response = await fetch(`${process.env.REACT_APP_ENDERECO_API}/jogador`,
        {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            "authorization": getToken()
            }
        })
    const data = await response.json()
    return data;
}

export const getJogadorPorIdAPI = async id => {
    const response = await fetch(`${process.env.REACT_APP_ENDERECO_API}/jogador/${id}`,
        {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            "authorization": getToken()
            }
        });
    const data = await response.json();
    return data;
}

export const deleteJogadorPorIdAPI = async id => {
    const response = await fetch(`${process.env.REACT_APP_ENDERECO_API}/jogador/${id}`,
        {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            "authorization": getToken()
            }
        });
    const data = await response.json();
    return data;
}

export const cadastraJogadorAPI = async (objeto, metodo) => {
    const response = await fetch(`${process.env.REACT_APP_ENDERECO_API}/jogador`, {
        method: metodo,
        headers: {
            "Content-Type": "application/json",
            "authorization": getToken()
        },
        body: JSON.stringify(objeto),
    })
    const data = await response.json();
    return data;
}
