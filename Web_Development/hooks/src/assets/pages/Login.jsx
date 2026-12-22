import { useState } from "react";

const Login = () => {

    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        const LoginDataPAcket = {
            userName : userName,
            password
        };
        console.log("Login Successful",LoginDataPAcket);
    };

    return (
        <>
        <form onSubmit={handleSubmit}>
            <input
                type = "text"
                name = "username"
                value = {username}
                placeholder = "Enter your username"
            />
            <input
                type = "password"
                name = "password"
                value = {password}
                placeholder = "Enter your password"
            />
            <button type = "submit">Login</button>
            onChange = {(e) => setUserName(e.target.value)}
            onChange = {(e) => setPassword(e.target.value)}
        </form>
        </>
    )}
