import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  // 🚨 1. 가격에 콤마(,) 찍어주는 함수
  const formatPrice = (price) => {
    if (!price) return '0';
    return Number(price).toLocaleString(); // 문자열이 섞여있어도 숫자로 바꿔서 콤마 쾅쾅!
  };

  // 🚨 2. DB에서 가져온 썸네일 배열 중 첫 번째[0] 이미지를 꺼냅니다.
  const imageUrl = product.thumbnails && product.thumbnails.length > 0 
    ? product.thumbnails[0] 
    : ''; // 이미지가 없으면 빈 공간으로 처리

  return (
    <CardContainer>
      <ImageWrapper>
        {/* 임시 이미지를 지우고 진짜 DB 썸네일 경로를 넣었습니다! */}
        <img src={imageUrl} alt={product.name} />
      </ImageWrapper>
      <ProductInfo>
        <Title>{product.name}</Title>
        <Price>₩{formatPrice(product.price)}</Price>
        {/* 🚨 3. 상세 페이지 경로를 Shop.jsx와 똑같이 `/shop/상품아이디` 로 맞췄습니다! */}
        <ViewLink to={`/shop/${product.id}`}>VIEW →</ViewLink>
      </ProductInfo>
    </CardContainer>
  );
}

// --- Styled Components ---
const CardContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  width: 100%;
`;

const ImageWrapper = styled.div`
  width: 100%;
  aspect-ratio: 1 / 1;
  background-color: #080808; /* Shop.jsx와 동일하게 어두운 배경 추가 */
  margin-bottom: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover; /* 이미지가 빈 공간 없이 꽉 차게 잘리도록 수정 (Shop 페이지와 통일) */
  }
`;

const ProductInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 11px;
  letter-spacing: 0.5px;
`;

const Title = styled.p`
  color: #aaa; 
`;

const Price = styled.p`
  font-weight: bold;
`;

const ViewLink = styled(Link)`
  margin-top: 5px;
  font-size: 10px;
  opacity: 0.7;
  transition: opacity 0.3s;
  color: #fff;
  text-decoration: none;

  &:hover {
    opacity: 1;
  }
`;