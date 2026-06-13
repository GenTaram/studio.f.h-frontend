import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <FooterContainer>
      <FooterContent>
        {/* 1. 왼쪽: 브랜드 정보 */}
        <BrandSection>
          <Logo>STUDIO.F.H.</Logo>
          <SubText>WE CREATE WEARABLE OBJECTS.</SubText>
          <BrandDesc>
            STUDIO.F.H. is a jewelry brand<br />
            that expresses the balance between<br />
            opposites.
          </BrandDesc>
          <CopyRight>© STUDIO.F.H. ALL RIGHTS RESERVED.</CopyRight>
        </BrandSection>

        {/* 2. 중앙: 고객센터 및 계좌 정보 (새로 추가된 부분) */}
        <CsSection>
          <SectionTitle>CUSTOMER SERVICE</SectionTitle>
          <InfoText>010-8612-4335</InfoText>
          <InfoText>riotub1@naver.com</InfoText>
          <InfoText>KAKAO: riotub</InfoText>
          <Space />
          <InfoText>10:00AM - 17:00PM</InfoText>
          <InfoText>점심시간 12:00 - 13:00</InfoText>
          <InfoText>(주말 / 공휴일 휴무)</InfoText>
          
          <Space />
          
          <SectionTitle>BANK INFO</SectionTitle>
          <InfoText>NH농협은행 302-1764-6661-81</InfoText>
        </CsSection>

        {/* 3. 오른쪽: 링크 및 SNS */}
        <LinkSection>
          <FooterLinks>
            <StyledLink to="/shop">SHOP</StyledLink>
            <StyledLink to="/about">ABOUT</StyledLink>
            <StyledLink to="/contact">CONTACT</StyledLink>
          </FooterLinks>

          <SocialSection>
            <SectionTitle>FOLLOW US</SectionTitle>
            <SocialIcons>
              {/* 실제 사용하시는 아이콘 이미지나 폰트어썸 등으로 교체하시면 됩니다 */}
              <a href="#" target="_blank" rel="noreferrer">📷</a>
              <a href="#" target="_blank" rel="noreferrer">🎵</a>
            </SocialIcons>
          </SocialSection>
        </LinkSection>

      </FooterContent>
    </FooterContainer>
  );
}

// --- Styled Components ---

const FooterContainer = styled.footer`
  background-color: #000;
  color: #fff;
  border-top: 1px solid #222; /* 상단 구분선 */
  padding: 60px 20px;
  margin-top: 100px; /* 컨텐츠와 푸터 사이 간격 */
`;

const FooterContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr; /* 3단 레이아웃 */
  gap: 40px;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr 1fr; /* 태블릿에서는 2단 */
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr; /* 모바일에서는 1단으로 세로 정렬 */
    text-align: center;
  }
`;

// --- 공통 스타일 ---
const SectionTitle = styled.h4`
  font-size: 12px;
  color: #fff;
  letter-spacing: 1px;
  margin-bottom: 20px;
  font-weight: 600;
`;

const InfoText = styled.p`
  font-size: 12px;
  color: #888;
  margin-bottom: 8px;
  line-height: 1.5;
`;

const Space = styled.div`
  height: 20px;
`;

// --- 1. 왼쪽 브랜드 섹션 ---
const BrandSection = styled.div`
  display: flex;
  flex-direction: column;
`;

const Logo = styled.h2`
  font-size: 20px;
  font-weight: bold;
  letter-spacing: 2px;
  margin-bottom: 20px;
`;

const SubText = styled.p`
  font-size: 11px;
  color: #aaa;
  margin-bottom: 40px;
  letter-spacing: 1px;
`;

const BrandDesc = styled.p`
  font-size: 11px;
  color: #666;
  line-height: 1.6;
  margin-bottom: 40px;
`;

const CopyRight = styled.p`
  font-size: 10px;
  color: #444;
  margin-top: auto; /* 맨 아래로 밀어내기 */
`;

// --- 2. 중앙 고객센터 섹션 ---
const CsSection = styled.div`
  display: flex;
  flex-direction: column;
`;

// --- 3. 오른쪽 링크 섹션 ---
const LinkSection = styled.div`
  display: flex;
  flex-direction: column;
`;

const FooterLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-bottom: 50px;
`;

const StyledLink = styled(Link)`
  font-size: 12px;
  color: #888;
  text-decoration: none;
  letter-spacing: 1px;
  transition: color 0.3s;

  &:hover {
    color: #fff;
  }
`;

const SocialSection = styled.div`
  display: flex;
  flex-direction: column;
`;

const SocialIcons = styled.div`
  display: flex;
  gap: 15px;
  
  a {
    font-size: 20px;
    color: #888;
    text-decoration: none;
    transition: color 0.3s;

    &:hover {
      color: #fff;
    }
  }

  @media (max-width: 768px) {
    justify-content: center;
  }
`;