import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom'; // 🚨 VIEW ALL 버튼을 위해 추가!
import Navbar from '../../components/layout/navbar';
import ProductCard from '../../components/product/ProductCard';
import Footer from '../../components/layout/Footer';

export default function Home() {
  // 🚨 1. 진짜 DB 데이터를 담을 state
  const [products, setProducts] = useState([]);

  // 🚨 2. 화면이 처음 켜질 때 백엔드에서 데이터 가져오기
  useEffect(() => {
    fetch('https://studio-f-h-backend.onrender.com/api/products')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          // 홈 화면이니까 가장 최신(또는 상위) 상품 딱 5개만 잘라서 넣습니다!
          setProducts(data.slice(0, 5));
        }
      })
      .catch((err) => console.error('홈 화면 상품 가져오기 에러:', err));
  }, []);

  return (
    <HomeWrapper>
      <Navbar />
      {/* --- 1. HERO SECTION --- */}
      <HeroSection>
        <HeroTitle>STUDIO.F.H.</HeroTitle>
        <ScrollIndicator>SCROLL DOWN <br/> ↓</ScrollIndicator>
      </HeroSection>

      {/* --- 2. COLLECTION SECTION --- */}
      <Section>
        <SectionHeader>
          <span>01</span><br/>COLLECTION
        </SectionHeader>
        
        <ProductGrid>
          {products.map((item) => (
            // 🚨 백엔드에서 가져온 진짜 데이터(item)를 ProductCard로 넘겨줍니다!
            <ProductCard key={item.id} product={item} />
          ))}
        </ProductGrid>
        
        {/* 🚨 VIEW ALL을 누르면 Shop 페이지로 이동하도록 Link를 달았습니다! */}
        <Link to="/shop" style={{ textDecoration: 'none' }}>
          <ViewAllBtn>VIEW ALL</ViewAllBtn>
        </Link>
      </Section>

      {/* --- 3. LOOKBOOK SECTION --- */}
      <Section>
        <SectionHeader>
          <span>02</span><br/>LOOKBOOK
        </SectionHeader>
        <LookbookGrid>
            <img src="/images/EarCuff1.png" alt="Lookbook 1" />
            <img src="/images/RingLook1.png" alt="Lookbook 2" />
            <img src="/images/RingLook2.png" alt="Lookbook 3" />
        </LookbookGrid>
      </Section>

      {/* --- 4. ABOUT SECTION --- */}
      <AboutSection>
        <SectionHeader>
          <span>03</span><br/>ABOUT
        </SectionHeader>
        <AboutContent>
          <AboutTitle>WE CREATE<br/>WEARABLE OBJECTS.</AboutTitle>
          <AboutText>
            <p>STUDIO.F.H. is a jewelry brand<br/>that expresses the balance between opposites.</p>
            <MoreLink href="/about">MORE ABOUT US →</MoreLink>
          </AboutText>
        </AboutContent>
      </AboutSection>
      <Footer />
    </HomeWrapper>
  );
}

// --- Styled Components ---

const HomeWrapper = styled.div`
  width: 100%;
`;

const HeroSection = styled.section`
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  
  background-image: url('/images/home_bg.png');
  background-size: cover; 
  background-position: center; 
  
  border-bottom: 1px solid #222;
`;

const HeroTitle = styled.h1`
  font-size: 12vw; 
  font-weight: 900;
  letter-spacing: -2px;
  z-index: 10;
`;

const ScrollIndicator = styled.div`
  position: absolute;
  bottom: 40px;
  left: 50px;
  font-size: 10px;
  letter-spacing: 1px;
  line-height: 1.5;
`;

const Section = styled.section`
  padding: 80px 50px;
  border-bottom: 1px solid #222;
  position: relative;
  
  max-width: 1400px; 
  margin: 0 auto; 
  width: 100%;

  @media (max-width: 768px) {
    padding: 50px 20px;
  }
`;

const SectionHeader = styled.h2`
  font-size: 12px;
  font-weight: normal;
  line-height: 1.4;
  margin-bottom: 60px;
  color: #ccc;
`;

const ProductGrid = styled.div`
  display: flex;
  justify-content: center; /* 🚨 핵심! 상품 개수와 상관없이 무조건 가운데 정렬! */
  flex-wrap: wrap; /* 상품이 5개가 넘어가면 자연스럽게 다음 줄로 넘어감 */
  gap: 20px;
  margin-bottom: 60px;
  width: 100%;

  /* 데스크탑: 한 줄에 5개씩 들어가도록 너비 계산 */
  & > div {
    width: calc((100% - 80px) / 5); 
  }

  /* 태블릿: 한 줄에 3개씩 */
  @media (max-width: 1024px) {
    & > div {
      width: calc((100% - 40px) / 3);
    }
  }
  
  /* 모바일: 한 줄에 2개씩 */
  @media (max-width: 768px) {
    gap: 10px; 
    & > div {
      width: calc((100% - 10px) / 2);
    }
  }
`;

const ViewAllBtn = styled.button`
  display: block;
  margin: 0 auto;
  background: transparent;
  color: #fff;
  border: 1px solid #333;
  padding: 15px 40px;
  font-size: 10px;
  letter-spacing: 1px;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    background: #fff;
    color: #000;
  }
`;

const LookbookGrid = styled.div`
  display: flex;
  justify-content: center; /* 🚨 룩북도 무조건 가운데 정렬! */
  flex-wrap: wrap; 
  gap: 15px;
  width: 100%;

  img {
    /* 데스크탑: 기본적으로 4장씩 들어가도록 너비 계산 (간격 15px * 3개 빼고 나누기) */
    width: calc((100% - 45px) / 4); 
    height: auto;
    object-fit: cover; 
    aspect-ratio: 3 / 4; 
    background-color: #1a1a1a;
  }

  /* 태블릿: 한 줄에 2장씩 */
  @media (max-width: 1024px) {
    img {
      width: calc((100% - 15px) / 2);
    }
  }

  /* 모바일: 한 줄에 1장씩 꽉 차게 */
  @media (max-width: 500px) {
    img {
      width: 100%;
    }
  }
`;

const AboutSection = styled(Section)`
  padding-bottom: 120px;
`;

const AboutContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 40px;
  }
`;

const AboutTitle = styled.h3`
  font-size: 48px;
  font-weight: normal;
  line-height: 1.1;
  color: #ddd;
`;

const AboutText = styled.div`
  font-size: 12px;
  line-height: 1.6;
  color: #999;
  text-align: right;

  @media (max-width: 768px) {
    text-align: left;
  }
`;

const MoreLink = styled.a`
  display: inline-block;
  margin-top: 20px;
  font-size: 10px;
  color: #fff;
`;