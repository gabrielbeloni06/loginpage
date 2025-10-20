import styled from 'styled-components';

export const Container = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
`;

export const Form = styled.form`
    display: flex;
    flex-direction: column;
    gap: 15px; 
    background-color: #1e1e1e;
    padding: 30px;
    border-radius: 8px;
    width: 350px;
    box-shadow: 0 4px 20px 0 rgba(0, 0, 0, 0.2);
`;

export const Title = styled.h1`
    text-align: center;
    margin-bottom: 10px;
    color: #fff;
`;

export const Input = styled.input`
    padding: 12px;
    border-radius: 4px;
    border: 1px solid #444;
    background-color: #333;
    color: #fff;
    font-size: 16px;

    &::placeholder {
        color: #888;
    }

    &:focus {
        outline: none;
        border-color: #007bff;
    }
`;

export const Button = styled.button`
    padding: 12px;
    border-radius: 4px;
    border: none;
    background-color: #007bff;
    color: #fff;
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
    margin-top: 10px;
    transition: background-color 0.2s;

    &:hover {
        background-color: #0056b3;
    }
`;

export const LinkButton = styled.button`
    background: none;
    border: none;
    color: #007bff;
    cursor: pointer;
    font-size: 14px;
    margin-top: 10px;

    &:hover {
        text-decoration: underline;
    }
`;