import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/navbar';
import Footer from '../../components/layout/Footer';

export default function Contact() {
  return (
    <PageWrapper>
      <Navbar />

      <Container>
        {/* 좌측: 연락처 정보 영역 (스크롤 시 화면에 고정됩니다!) */}
        <LeftInfo>
          <HeaderBox>
            <HugeTitle>CONTACT</HugeTitle>
            <SubText>WE CREATE WEARABLE OBJECTS.</SubText>
          </HeaderBox>

          <ContactDetails>
            <InfoBlock>
              <Label>EMAIL</Label>
              <StyledLink href="mailto:riotub1@naver.com">riotub1@naver.com</StyledLink>
            </InfoBlock>

            <InfoBlock>
              <Label>INSTAGRAM</Label>
              <StyledLink href="https://instagram.com" target="_blank" rel="noreferrer">
                @STUDIO.F.H
              </StyledLink>
            </InfoBlock>

            <InfoBlock>
              <Label>LOCATION</Label>
              <NormalText>SEOUL, KOREA</NormalText>
            </InfoBlock>
          </ContactDetails>

          <Divider />

          <MessageText>
            협업, 문의, 피드백 등<br />
            모든 형태의 메시지를 환영합니다.
          </MessageText>
        </LeftInfo>

        {/* 우측: 세로로 나열된 갤러리 영역 */}
        <RightGallery>
          {/* public/images 폴더에 contact1.jpg, 2, 3 을 넣어주세요 */}
          <img src="/images/EarCuff1.png" alt="Contact Gallery 1" />
          <img src="/images/RingLook2-1.png" alt="Contact Gallery 2" />
          <img src="/images/RingLook2.png" alt="Contact Gallery 3" />
        </RightGallery>
      </Container>

      <Footer />
    </PageWrapper>
  );
}

// --- Styled Components ---

const PageWrapper = styled.div`
  background-color: #000;
  color: #fff;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const Container = styled.div`
  max-width: 1400px;
  width: 100%;
  margin: 0 auto;
  padding: 180px 50px 100px; /* 상단 네비게이션 여백 확보 */
  display: flex;
  align-items: flex-start; /* 🚨 아주 중요: Sticky가 작동하려면 flex-start여야 함 */
  gap: 80px;
  flex: 1;

  @media (max-width: 1024px) {
    flex-direction: column; /* 태블릿/모바일은 세로로 배치 */
    gap: 60px;
    padding: 120px 20px 80px;
  }
`;

const LeftInfo = styled.div`
  flex: 1;
  /* 👇 마법의 코드! 스크롤을 내려도 화면 위에서 180px 떨어진 곳에 멈춰있습니다. */
  position: sticky;
  top: 180px; 
  
  display: flex;
  flex-direction: column;

  @media (max-width: 1024px) {
    position: relative; /* 모바일에서는 고정 해제 */
    top: 0;
  }
`;

const HeaderBox = styled.div`
  margin-bottom: 80px;
`;

const HugeTitle = styled.h1`
  font-size: 6vw; /* 화면 크기에 비례 */
  font-weight: 900;
  letter-spacing: -2px;
  margin: 0 0 10px 0;

  @media (max-width: 1024px) {
    font-size: 10vw;
  }
`;

const SubText = styled.p`
  font-size: 14px;
  font-weight: bold;
  letter-spacing: 1px;
`;

const ContactDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;
  margin-bottom: 50px;
`;

const InfoBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.span`
  font-size: 11px;
  color: #aaa;
  letter-spacing: 1px;
`;

const StyledLink = styled.a`
  font-size: 14px;
  color: #fff;
  text-decoration: underline;
  text-underline-offset: 4px; /* 밑줄을 글씨에서 살짝 떨어뜨림 */
  transition: opacity 0.3s;

  &:hover {
    opacity: 0.6;
  }
`;

const NormalText = styled.span`
  font-size: 14px;
  color: #fff;
`;

const Divider = styled.div`
  width: 40px;
  height: 1px;
  background-color: #444;
  margin-bottom: 30px;
`;

const MessageText = styled.p`
  font-size: 13px;
  color: #ccc;
  line-height: 1.8;
  word-break: keep-all;
`;

const RightGallery = styled.div`
  flex: 1.2;
  display: flex;
  flex-direction: column;
  gap: 20px; /* 사진 사이 간격 */

  img {
    width: 100%;
    height: auto;
    object-fit: cover;
    background-color: #1a1a1a; /* 이미지가 없을 때 까만 박스 */
  }
`;

const SocialIcons = styled.div` display: flex; gap: 15px; font-size: 18px; span { cursor: pointer; } `;