import React, { useState, useEffect, useContext } from 'react';
import styled from 'styled-components';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';

export default function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const { totalCartCount } = useContext(CartContext);

  // 🔍 검색창을 열고 닫는 상태 & 검색어 상태
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser)); 
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    alert('로그아웃 되었습니다.');
    navigate('/');
  };

  // 🔍 엔터를 치거나 검색을 실행할 때 작동하는 함수
  const handleSearch = (e) => {
    e.preventDefault(); // 새로고침 방지
    if (!searchTerm.trim()) return; // 빈칸 검색 방지

    // 검색어를 달고 SHOP 페이지로 이동합니다! (예: /shop?search=셔츠)
    navigate(`/shop?search=${searchTerm}`);
    
    // 검색 후 창을 닫고 검색어 비우기
    setIsSearchOpen(false);
    setSearchTerm('');
  };

  return (
    <NavContainer>
      
      {/* 1. 왼쪽 구역: 로고 */}
      <LeftSection>
        <Link to="/">
          <img src="/images/Logo.png" alt="STUDIO.F.H." />
        </Link>
      </LeftSection>

      {/* 2. 중앙 구역: 메인 메뉴 */}
      <CenterSection>
        <Link to="/shop">SHOP</Link>
        <Link to="/about">ABOUT</Link>
        <Link to="/contact">CONTACT</Link>
      </CenterSection>

      {/* 3. 오른쪽 구역: 유저 정보 + 검색 + 장바구니 */}
      <RightSection>
        {user ? (
          <AuthGroup>
            {/* 🚨 MY PAGE 버튼 추가! */}
            <Link to="/mypage" className="mypage-link">MY PAGE</Link>
            <span className="auth-btn" onClick={handleLogout}>LOGOUT</span>
          </AuthGroup>
        ) : (
          <Link to="/login" className="login-link">LOGIN</Link>
        )}
        
        {/* 🔍 SEARCH 버튼 */}
        <SearchToggle onClick={() => setIsSearchOpen(!isSearchOpen)}>
          SEARCH
        </SearchToggle>

        <CartButton>
          <Link to="/cart">CART ({totalCartCount})</Link>
        </CartButton>
      </RightSection>

      {/* 🔍 스르륵 내려오는 검색창 오버레이 (네비바 바로 아래에 붙습니다) */}
      <SearchOverlay $isOpen={isSearchOpen}>
        <SearchForm onSubmit={handleSearch}>
          <SearchInput 
            type="text" 
            placeholder="검색어를 입력하세요 (예: 셔츠)" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <CloseBtn type="button" onClick={() => setIsSearchOpen(false)}>✕</CloseBtn>
        </SearchForm>
      </SearchOverlay>

    </NavContainer>
  );
}

// --- Styled Components ---

const NavContainer = styled.nav`
  position: absolute;
  top: 0; left: 0; width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 30px 50px;
  z-index: 100;
  font-size: 12px;
  letter-spacing: 1px;

  @media (max-width: 768px) {
    padding: 20px;
  }
`;

const LeftSection = styled.div`
  flex: 1; 
  display: flex;
  justify-content: flex-start; 
  
  a { display: flex; align-items: center; }
  img {
    height: 24px;
    width: auto;
    cursor: pointer;
    transition: opacity 0.3s;
  }
  img:hover { opacity: 0.7; }
`;

const CenterSection = styled.div`
  flex: 1; 
  display: flex;
  justify-content: center; 
  gap: 40px;
  
  a {
    color: #fff;
    text-decoration: none;
    transition: opacity 0.3s;
    cursor: pointer;
    &:hover { opacity: 0.6; }
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

const RightSection = styled.div`
  flex: 1; 
  display: flex;
  justify-content: flex-end; 
  align-items: center;
  gap: 30px; 

  a.login-link {
    color: #fff;
    text-decoration: none;
    transition: opacity 0.3s;
    cursor: pointer;
    &:hover { opacity: 0.6; }
  }
`;

const AuthGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 15px; 

  .user-name {
    color: #888; 
    cursor: default;
  }

  .auth-btn {
    color: #fff;
    cursor: pointer;
    transition: opacity 0.3s;
    text-decoration: underline; 
    text-underline-offset: 4px;
    &:hover { opacity: 0.6; }
  }
`;

/* 🔍 SEARCH 글씨(버튼) 스타일 */
const SearchToggle = styled.div`
  color: #fff;
  cursor: pointer;
  transition: opacity 0.3s;
  &:hover { opacity: 0.6; }
`;

const CartButton = styled.div`
  a {
    color: #fff;
    text-decoration: none;
    transition: opacity 0.3s;
    &:hover { opacity: 0.6; }
  }
  cursor: pointer;
`;

/* 🔍 검색창 오버레이 스타일 (네비바 바로 밑에서 나타남) */
const SearchOverlay = styled.div`
  position: absolute;
  top: 100%; /* 네비바 바로 아래에 위치 */
  left: 0;
  width: 100%;
  background: rgba(0, 0, 0, 0.9);
  backdrop-filter: blur(10px); /* 배경을 살짝 흐리게 */
  padding: 30px 50px;
  display: flex;
  justify-content: center;
  
  /* 스르륵 나타나는 애니메이션 마법 */
  opacity: ${props => (props.$isOpen ? '1' : '0')};
  visibility: ${props => (props.$isOpen ? 'visible' : 'hidden')};
  transform: translateY(${props => (props.$isOpen ? '0' : '-20px')});
  transition: all 0.4s ease;
  z-index: 99;
  border-top: 1px solid #222;
`;

const SearchForm = styled.form`
  width: 100%;
  max-width: 600px; /* 검색창이 너무 길어지지 않게 고정 */
  display: flex;
  align-items: center;
  gap: 20px;
`;

const SearchInput = styled.input`
  flex: 1;
  background: transparent;
  border: none;
  border-bottom: 1px solid #fff; /* 밑줄만 있는 시크한 디자인 */
  color: #fff;
  font-size: 16px;
  padding: 10px 5px;
  outline: none;

  &::placeholder {
    color: #555;
    font-size: 14px;
    letter-spacing: 1px;
  }
`;

const CloseBtn = styled.button`
  background: transparent;
  border: none;
  color: #888;
  font-size: 20px;
  cursor: pointer;
  transition: color 0.3s;

  &:hover {
    color: #fff;
  }
`;