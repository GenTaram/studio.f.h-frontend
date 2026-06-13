import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/navbar';
import Footer from '../../components/layout/Footer';

export default function About() {
  return (
    <PageWrapper>
      <Navbar />

      <ContentContainer>
        {/* 좌측 텍스트 영역 */}
        <TextSection>
          <SectionLabel>ABOUT</SectionLabel>
          
          <MainTitle>
            우리는<br />
            기준으로<br />
            정의되지 않는다.
          </MainTitle>
          
          <Description>
            사회가 만들어놓은 정형화된 기준, 완벽함, 이미지에<br />
            얽매이지 않겠다는 Studio F.H.의 핵심 철학을 담는다.<br />
            우리의 주얼리는 누군가가 만든 기준이 아닌,<br />
            자신만의 형태와 정체성을 찾아가는 과정을 표현한다.
          </Description>
        </TextSection>

        {/* 우측 이미지 영역 */}
        <ImageSection>
          {/* public/images 폴더에 about-img.jpg 를 넣어주세요 */}
          <img src="/images/RingLook2-1.png" alt="About Studio F.H." />
        </ImageSection>
      </ContentContainer>

      <Footer />
    </PageWrapper>
  );
}

// --- Styled Components ---

const PageWrapper = styled.div`
  background-color: #000; /* 🚨 배경을 검정색으로 설정 */
  color: #fff; /* 🚨 글씨를 흰색으로 설정 */
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  padding-top: 120px; /* Navbar 영역만큼 띄워줌 */
`;

const ContentContainer = styled.div`
  max-width: 1400px;
  width: 100%;
  margin: 0 auto;
  padding: 50px;
  display: flex;
  align-items: center; /* 세로 중앙 정렬 */
  justify-content: space-between;
  gap: 100px;
  flex: 1; /* 푸터를 맨 아래로 밀어내기 위해 공간 차지 */

  /* 👇 반응형: 태블릿/모바일에서는 이미지가 위로 가고 텍스트가 아래로 가도록 세로 배치 */
  @media (max-width: 1024px) {
    flex-direction: column-reverse;
    gap: 50px;
    padding: 30px 20px 80px;
  }
`;

const TextSection = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;

  @media (max-width: 1024px) {
    align-items: center; /* 모바일에서는 가운데 정렬 */
    text-align: center;
  }
`;

const SectionLabel = styled.div`
  font-size: 12px;
  font-weight: bold;
  letter-spacing: 2px;
  margin-bottom: 60px;
  color: #ccc;

  @media (max-width: 1024px) {
    margin-bottom: 30px;
  }
`;

const MainTitle = styled.h1`
  font-size: 48px; /* 한글 폰트에 맞게 큼직하게 설정 */
  font-weight: 800;
  line-height: 1.3;
  margin: 0 0 40px 0;
  word-break: keep-all; /* 단어 단위로 줄바꿈 되도록 설정 */

  @media (max-width: 768px) {
    font-size: 36px;
  }
`;

const Description = styled.p`
  font-size: 14px;
  line-height: 2; /* 행간을 넓혀서 읽기 편하게 */
  color: #aaa; /* 시안처럼 약간 회색빛 텍스트 */
  word-break: keep-all;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`;

const ImageSection = styled.div`
  flex: 1.2; /* 사진 영역을 텍스트보다 살짝 더 넓게 배정 */
  width: 100%;
  
  img {
    width: 100%;
    height: auto;
    max-height: 800px;
    object-fit: cover;
  }
`;

const SocialIcons = styled.div` display: flex; gap: 15px; font-size: 18px; span { cursor: pointer; } `;