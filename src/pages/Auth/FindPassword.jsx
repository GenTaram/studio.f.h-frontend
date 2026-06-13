import React, { useState } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/navbar';
import Footer from '../../components/layout/Footer';

export default function FindPassword() {
  const [email, setEmail] = useState('');
  const [isSent, setIsSent] = useState(false); // 전송 완료 상태

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // 🚨 나중에 백엔드로 이메일 확인 요청을 보내는 곳입니다.
    console.log('비밀번호 재설정 요청 이메일:', email);
    
    // 이메일이 전송되었다고 가정하고 화면 상태를 바꿉니다.
    setIsSent(true); 
  };

  return (
    <PageWrapper>
      <Navbar />
      <AuthContainer>
        <Title>FIND PASSWORD</Title>
        <SubText>가입하신 이메일 주소를 입력해 주세요.</SubText>

        {!isSent ? (
          <Form onSubmit={handleSubmit}>
            <Input 
              type="email" 
              placeholder="EMAIL" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
            <SubmitBtn type="submit">SEND EMAIL</SubmitBtn>
          </Form>
        ) : (
          <SuccessMessage>
            <p>비밀번호 재설정 링크가 발송되었습니다.</p>
            <p className="email">{email}</p>
            <p>이메일을 확인해 주세요.</p>
          </SuccessMessage>
        )}

        <BottomLinks>
          <Link to="/login">로그인</Link>
          <Divider>|</Divider>
          <Link to="/signup">회원가입</Link>
        </BottomLinks>

      </AuthContainer>
    </PageWrapper>
  );
}

// --- Styled Components ---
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
  font-size: 12px; color: #888; margin-bottom: 50px; text-align: center; line-height: 1.5;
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

const SuccessMessage = styled.div`
  text-align: center; border: 1px solid #333; padding: 40px 20px; width: 100%;
  
  p { font-size: 13px; color: #aaa; margin: 10px 0; }
  .email { color: #fff; font-weight: bold; font-size: 15px; margin: 20px 0; text-decoration: underline; }
`;

const BottomLinks = styled.div`
  display: flex; align-items: center; gap: 15px; margin-top: 40px;
  
  a { font-size: 12px; color: #888; text-decoration: none; &:hover { color: #fff; } }
`;

const Divider = styled.span`
  color: #333; font-size: 12px;
`;