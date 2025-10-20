import React, { useState } from 'react';
import { 
    Container,
    Form,
    Title,
    Input,
    Button,
    LinkButton
} from './styles';
export function LoginPage() {
    const [isLogin, setIsLogin] = useState(true);

    const toggleForm = (e) => {
        e.preventDefault();
        setIsLogin(!isLogin);
    };
    return (
        <Container>
            {isLogin ? (
                <Form>
                    <Title>Login</Title>
                    <Input type="email" placeholder="Email" />
                    <Input type="password" placeholder="Senha" />
                    <Button type="submit">Entrar</Button>
                    <LinkButton onClick={toggleForm}>
                        Não tem uma conta? Cadastre-se
                    </LinkButton>
                </Form>
            ) : (
                <Form>
                    <Title>Cadastro</Title>
                    <Input type="text" placeholder="Nome" />
                    <Input type="email" placeholder="Email" />
                    <Input type="password" placeholder="Senha" />
                    <Button type="submit">Cadastrar</Button>
                    <LinkButton onClick={toggleForm}>
                        Já tem uma conta? Faça o Login
                    </LinkButton>
                </Form>
            )}
        </Container>
    );
}