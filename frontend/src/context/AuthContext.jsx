import {
    createContext,
    useContext,
    useState
}
from "react";

const AuthContext =
createContext();

export const AuthProvider =
({children}) => {

    const [user,setUser] =
    useState(
        JSON.parse(
            localStorage.getItem("user")
        )
    );

    const login =
    (data) => {

        const nextUser = data.user || {
            id: data.userId,
            role: data.role
        };

        localStorage.setItem(
            "token",
            data.token
        );

        localStorage.setItem(
            "user",
            JSON.stringify(nextUser)
        );

        setUser(nextUser);
    };

    const logout =
    () => {

        localStorage.clear();

        setUser(null);
    };

    return (

        <AuthContext.Provider
            value={{
                user,
                login,
                logout
            }}
        >

            {children}

        </AuthContext.Provider>

    );

};

export const useAuth =
() => useContext(AuthContext);