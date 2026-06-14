import React, { useState } from 'react';
import styled from 'styled-components';
import { Link, useNavigate } from 'react-router-dom'; // 🚨 useNavigate 추가
import Navbar from '../../components/layout/navbar';
import Footer from '../../components/layout/Footer';

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  // 🚨 1. 사용자가 입력할 이메일, 비밀번호를 담는 공간
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  // 🚨 2. 글자 입력 시 작동하는 함수
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // 🚨 3. [Login] 버튼 누를 때 작동하는 함수 (백엔드 연결)
  const handleSubmit = async (e) => {
    e.preventDefault(); // 새로고침 방지

    try {
      const response = await fetch('https://studio-f-h-backend.onrender.com/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        alert(`${data.user.name}님, 환영합니다!`); // 백엔드에서 받은 이름으로 인사
        
        // 🔑 가장 중요한 핵심! 브라우저(로컬 스토리지)에 로그인 정보 저장하기
        localStorage.setItem('user', JSON.stringify(data.user));
        
        navigate('/'); // 로그인 성공 후 메인 화면으로 이동!
      } else {
        alert(data.error); // "비밀번호가 틀렸습니다" 등 에러 메시지 띄우기
      }
    } catch (error) {
      console.error('로그인 에러:', error);
      alert('서버와 연결할 수 없습니다. 백엔드가 켜져 있는지 확인해 주세요.');
    }
  };

  return (
    <PageWrapper>
      <Navbar />

      {/* --- 상단 배경 및 거대한 로고 --- */}
      <HeaderArea>
        <HeroBackground />
        <HugeLogo>STUDIO.F.H.</HugeLogo>
      </HeaderArea>

      {/* --- 중앙 로그인 폼 --- */}
      <FormContainer>
        <Title>LOGIN</Title>
        <SubTitle>WELCOME BACK.<br />PLEASE LOGIN TO CONTINUE.</SubTitle>

        {/* 🚨 4. form에 onSubmit 연결 */}
        <Form onSubmit={handleSubmit}>
          <InputGroup>
            <label>EMAIL</label>
            {/* 🚨 5. input에 name, value, onChange 연결 */}
            <input 
              type="email" 
              name="email"
              placeholder="Enter your email" 
              value={formData.email}
              onChange={handleChange}
              required
            />
          </InputGroup>

          <InputGroup>
            <label>PASSWORD</label>
            <PasswordWrapper>
              {/* 🚨 6. input에 name, value, onChange 연결 */}
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <Icon onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? "👁️" : "👁️‍🗨️"}
              </Icon>
            </PasswordWrapper>
          </InputGroup>

          {/* 🚨 7. button 타입을 submit으로 변경 */}
          <SubmitBtn type="submit">
            Login
          </SubmitBtn>

          <Divider>
            <span>OR</span>
          </Divider>

          <BottomLinks>
            <StyledLink to="/signup">CREATE ACCOUNT</StyledLink>
            <StyledLink to="/find-password">FORGOT PASSWORD?</StyledLink>
          </BottomLinks>
        </Form>
      </FormContainer>

      {/* --- 하단 푸터 --- */}
      <Footer />
    </PageWrapper>
  );
}

// --- Styled Components (완벽 반응형) ---

const PageWrapper = styled.div`
  background-color: #000;
  color: #fff;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const HeaderArea = styled.div`
  position: relative;
  height: 60vh; 
  min-height: 450px;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;

  @media (max-width: 768px) {
    height: 40vh;
    min-height: 300px;
  }
`;

const HeroBackground = styled.div`
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background-image: url('/images/home_bg.png'); 
  background-size: cover;
  background-position: center 20%;
  opacity: 0.6; 
  mask-image: linear-gradient(to bottom, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 100%);
  -webkit-mask-image: linear-gradient(to bottom, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 100%);
  z-index: 1;
`;

const HugeLogo = styled.h1`
  position: relative;
  font-size: 8vw;
  font-weight: 900;
  letter-spacing: -2px;
  z-index: 10;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 12vw;
  }
`;

const FormContainer = styled.div`
  max-width: 400px;
  width: 100%;
  margin: 0 auto;
  padding: 40px 20px 80px;
  z-index: 10;
  box-sizing: border-box;
`;

const Title = styled.h2`
  text-align: center;
  font-size: 24px;
  letter-spacing: 2px;
  margin-bottom: 20px;
`;

const SubTitle = styled.p`
  text-align: center;
  font-size: 12px;
  color: #aaa;
  margin-bottom: 40px;
  line-height: 1.5;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  label {
    font-size: 10px;
    color: #ccc;
    letter-spacing: 1px;
  }

  input {
    width: 100%;
    background: transparent;
    border: 1px solid #333;
    color: #fff;
    padding: 15px;
    font-size: 14px;
    box-sizing: border-box;
    transition: border 0.3s;
    outline: none;

    &:focus {
      border: 1px solid #fff;
    }
  }
`;

const PasswordWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const Icon = styled.span`
  position: absolute;
  right: 15px;
  cursor: pointer;
  color: #888;
  font-size: 16px;
`;

const SubmitBtn = styled.button`
  width: 100%;
  background: #fff;
  color: #000;
  border: none;
  padding: 15px;
  font-size: 14px;
  font-weight: bold;
  letter-spacing: 1px;
  cursor: pointer;
  margin-top: 10px;
  transition: opacity 0.3s;

  &:hover {
    opacity: 0.8;
  }
`;

const Divider = styled.div`
  display: flex;
  align-items: center;
  text-align: center;
  color: #555;
  font-size: 10px;
  margin: 20px 0;

  &::before,
  &::after {
    content: '';
    flex: 1;
    border-bottom: 1px solid #333;
  }
  
  span {
    padding: 0 15px;
  }
`;

const SocialIcons = styled.div`
  display: flex;
  gap: 15px;
  font-size: 18px;
  
  span { cursor: pointer; }
`;

const BottomLinks = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  margin-top: 40px;
`;

const StyledLink = styled(Link)`
  font-size: 13px;
  color: #888;
  letter-spacing: 1px;
  text-decoration: none;
  transition: color 0.3s ease;

  &:hover {
    color: #fff;
  }
`;