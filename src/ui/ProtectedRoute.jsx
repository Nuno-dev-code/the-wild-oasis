import { useNavigate } from "react-router-dom";
import { useUser } from "../features/authentication/useUser";
import Spinner from "./Spinner"
import { useEffect } from "react";
import styled from "styled-components";

const FullPage = styled.div`
height: 100vh;
background-color: var(--color-grey-50);
display: flex;
align-items: center;
justify-content: center;
`;

function ProtectedRoute({ children }) {
    const navigate = useNavigate();
    // 1. Load the auth user
    const { isLoading, isAuthenticated } = useUser();


    //2. If there is NO auth user, redirect to login
    useEffect(function () {
        if (!isAuthenticated && !isLoading) navigate("/login");
    }, [isLoading, isAuthenticated, navigate])


    //3. While loading, show spinner
    if (isLoading) return (
        <FullPage>
            <Spinner />
        </FullPage>
    )

    //4. If there is Auth, render content
    if (isAuthenticated) return children;

}


export default ProtectedRoute;