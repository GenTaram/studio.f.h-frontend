import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Link, useLocation } from 'react-router-dom'; // 🚨 주소창을 읽기 위해 useLocation 추가!
import Navbar from '../../components/layout/navbar';
import Footer from '../../components/layout/Footer';

export default function Shop() {
  const [products, setProducts] = useState([]);
  
  // 🚨 1. 현재 주소창의 정보를 가져옵니다.
  const location = useLocation();
  
  // 🚨 2. 주소창에서 '?search=검색어' 부분만 쏙 뽑아냅니다.
  const queryParams = new URLSearchParams(location.search);
  const searchQuery = queryParams.get('search'); // 예: '셔츠', '바지' 등이 담깁니다.

  // 🚨 3. 화면이 처음 켜질 때, 또는 '검색어(searchQuery)'가 바뀔 때마다 실행됩니다.
// (기존 Shop.jsx의 useEffect 부분을 이걸로 바꿔주세요!)
  useEffect(() => {
    const fetchUrl = searchQuery 
      ? `https://studio-f-h-backend.onrender.com/api/products/search?q=${searchQuery}`
      : 'https://studio-f-h-backend.onrender.com/api/products';

    fetch(fetchUrl)
      .then((res) => res.json())
      .then((data) => {
        // 🚨 방어막 추가: 받아온 data가 배열이면 그대로 넣고, 아니면 빈 배열 []을 넣습니다!
        if (Array.isArray(data)) {
          setProducts(data);
        } else {
          console.error("백엔드에서 이상한 데이터가 왔습니다:", data);
          setProducts([]); // 에러 나지 않게 빈 장바구니로 둔갑!
        }
      })
      .catch((err) => {
        console.error('데이터 가져오기 에러:', err);
        setProducts([]); // 통신 에러가 나도 빈 장바구니로 처리!
      });
      
  }, [searchQuery]); 
  // 숫자(150000)를 한국 돈 형식(₩150,000)으로 예쁘게 바꿔주는 함수
  const formatPrice = (price) => {
    // 혹시 price가 없거나 이상한 값일 때 에러나는 것을 방지
    if (!price) return '₩0'; 
    return `₩${price.toLocaleString()}`;
  };

  return (
    <PageWrapper>
      <Navbar />

      {/* --- 상단 배경 및 타이틀 --- */}
      <HeaderArea>
        <HeroBackground />
        <TitleContent>
          {/* 🚨 4. 검색 여부에 따라 타이틀 글씨를 다르게 보여줍니다! */}
          <HugeLogo>{searchQuery ? 'SEARCH RESULTS' : 'SHOP'}</HugeLogo>
          <SubText>
            {searchQuery 
              ? `'${searchQuery}'에 대한 검색 결과입니다.` 
              : 'WE CREATE WEARABLE OBJECTS.'}
          </SubText>
        </TitleContent>
      </HeaderArea>

      {/* --- 상품 목록 섹션 --- */}
      <ShopSection>
        {/* 🚨 5. 검색 결과가 하나도 없을 때 보여줄 안내문구 추가! */}
        {products.length === 0 ? (
          <EmptyMessage>해당하는 상품이 없습니다. 다른 검색어를 입력해 보세요.</EmptyMessage>
        ) : (
          <ProductGrid>
            {products.map((item) => (
              <ProductCard key={item.id} to={`/shop/${item.id}`}>
                <ImageWrapper>
                  <img
                    src={item.thumbnails ? item.thumbnails[0] : ""}
                    alt={item.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </ImageWrapper>
                <InfoWrapper>
                  <ProductName>{item.id}. {item.name}</ProductName>
                  {/* 만들어두신 formatPrice 함수를 적용했습니다! */}
                  <ProductPrice>{formatPrice(item.price)}</ProductPrice>
                </InfoWrapper>
              </ProductCard>
            ))}
          </ProductGrid>
        )}
      </ShopSection>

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
  height: 50vh;
  min-height: 400px;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;

  @media (max-width: 768px) {
    height: 35vh;
    min-height: 250px;
  }
`;

const HeroBackground = styled.div`
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background-image: url('/images/home_bg.png'); 
  background-size: cover;
  background-position: center 20%;
  opacity: 0.5;
  
  mask-image: linear-gradient(to bottom, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 100%);
  -webkit-mask-image: linear-gradient(to bottom, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 100%);
  z-index: 1;
`;

const TitleContent = styled.div`
  position: relative;
  z-index: 10;
  text-align: center;
`;

const HugeLogo = styled.h1`
  font-size: 8vw;
  font-weight: 900;
  letter-spacing: -2px;
  margin: 0 0 10px 0;

  @media (max-width: 768px) {
    font-size: 15vw;
  }
`;

const SubText = styled.p`
  font-size: 14px;
  letter-spacing: 1px;
  color: #fff;
  font-weight: bold;

  @media (max-width: 768px) {
    font-size: 12px;
  }
`;

const ShopSection = styled.section`
  max-width: 1400px;
  width: 100%;
  margin: 0 auto;
  padding: 50px;
  flex: 1; 

  @media (max-width: 768px) {
    padding: 30px 20px;
  }
`;

/* 🚨 검색 결과가 없을 때 보여줄 텍스트 스타일 */
const EmptyMessage = styled.div`
  text-align: center;
  padding: 100px 0;
  font-size: 16px;
  color: #888;
  letter-spacing: 1px;
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr); 
  gap: 30px;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: repeat(1, 1fr);
    gap: 20px;
  }
`;

const ProductCard = styled(Link)`
  text-decoration: none;
  color: #fff;
  display: flex;
  flex-direction: column;
  border: 1px solid #1a1a1a; 
  transition: transform 0.3s, border-color 0.3s;

  &:hover {
    transform: translateY(-5px);
    border-color: #333;
  }
`;

const ImageWrapper = styled.div`
  width: 100%;
  aspect-ratio: 1 / 1; 
  background-color: #080808; 
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const InfoWrapper = styled.div`
  padding: 25px 20px;
  border-top: 1px solid #1a1a1a; 
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const ProductName = styled.div`
  font-size: 16px;
  font-weight: bold;
  letter-spacing: 1px;
`;

const ProductPrice = styled.div`
  font-size: 14px;
  color: #ccc;
`;