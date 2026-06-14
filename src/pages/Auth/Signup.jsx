import React, { useState } from 'react';
import styled from 'styled-components';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../../components/layout/navbar';

export default function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // 👇 이 부분이 실제 백엔드와 연결되도록 수정되었습니다!
  const handleSubmit = async (e) => {
    e.preventDefault(); 
    
    // 1. 비밀번호 확인 검사
    if (formData.password !== formData.confirmPassword) {
      alert('비밀번호가 일치하지 않습니다.');
      return;
    }

    try {
      // 2. 뚫어놓은 백엔드 길로 데이터 쏘기
      const response = await fetch('https://studio-f-h-backend.onrender.com/api/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        // 백엔드에는 confirmPassword를 뺀 나머지 3개만 보냅니다.
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          name: formData.name
        })
      });

      const data = await response.json();

      // 3. 결과 처리
      if (response.ok) {
        alert('회원가입이 완료되었습니다. 환영합니다! 🎉');
        navigate('/login'); // 가입 완료 후 로그인 페이지로 슝!
      } else {
        alert(data.error); // "이미 사용 중인 이메일입니다" 등의 에러 띄우기
      }
    } catch (error) {
      console.error('회원가입 요청 에러:', error);
      alert('서버와 연결할 수 없습니다. 백엔드가 켜져 있는지 확인해 주세요.');
    }
  };

  return (
    <PageWrapper>
      <Navbar />
      <AuthContainer>
        <Title>CREATE ACCOUNT</Title>
        <SubText>STUDIO.F.H.의 멤버가 되어보세요.</SubText>

        <Form onSubmit={handleSubmit}>
          <Input 
            type="email" 
            name="email" 
            placeholder="EMAIL" 
            value={formData.email}
            onChange={handleChange}
            required 
          />
          <Input 
            type="password" 
            name="password" 
            placeholder="PASSWORD" 
            value={formData.password}
            onChange={handleChange}
            required 
          />
          <Input 
            type="password" 
            name="confirmPassword" 
            placeholder="CONFIRM PASSWORD" 
            value={formData.confirmPassword}
            onChange={handleChange}
            required 
          />
          <Input 
            type="text" 
            name="name" 
            placeholder="NAME" 
            value={formData.name}
            onChange={handleChange}
            required 
          />
          
          <SubmitBtn type="submit">SIGN UP</SubmitBtn>
        </Form>

        <LoginLink to="/login">이미 계정이 있으신가요? 로그인</LoginLink>
      </AuthContainer>
    </PageWrapper>
  );
}

// --- Styled Components (고객님 코드 그대로 유지) ---
const PageWrapper = styled.div`
  background-color: #000; color: #fff; min-height: 100vh;
  display: flex; flex-direction: column;
`;

const AuthContainer = styled.div`
  max-width: 400px; width: 100%; margin: 150px auto 100px; padding: 0 20px;
  display: flex; flex-direction: column; align-items: center; flex: 1;
`;

const Title = styled.h1`
  font-size: 24px; letter-spacing: 2px; margin-bottom: 10px;
`;

const SubText = styled.p`
  font-size: 12px; color: #888; margin-bottom: 50px;
`;

const Form = styled.form`
  width: 100%; display: flex; flex-direction: column; gap: 20px;
`;

const Input = styled.input`
  width: 100%; padding: 15px 0; background: transparent;
  border: none; border-bottom: 1px solid #333; color: #fff;
  font-size: 14px; outline: none; transition: border-color 0.3s;
  
  &:focus { border-bottom: 1px solid #fff; }
  &::placeholder { color: #555; letter-spacing: 1px; }
`;

const SubmitBtn = styled.button`
  width: 100%; padding: 18px; margin-top: 20px; background: #fff; color: #000;
  border: none; font-weight: bold; letter-spacing: 1px; cursor: pointer;
  transition: opacity 0.3s;
  
  &:hover { opacity: 0.8; }
`;

const LoginLink = styled(Link)`
  margin-top: 30px; font-size: 12px; color: #888;
  text-decoration: underline; text-underline-offset: 4px;
  &:hover { color: #fff; }
`;