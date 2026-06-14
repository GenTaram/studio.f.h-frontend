import React, { useState, useEffect, useContext } from 'react'; 
import styled from 'styled-components';
import { useParams, useNavigate, Link } from 'react-router-dom'; 
import Navbar from '../../components/layout/navbar'; 
import { CartContext } from '../../context/CartContext';
import Footer from '../../components/layout/Footer';

export default function ProductDetail() {
  const { id } = useParams(); 
  const navigate = useNavigate();
  const { cartItems, setCartItems } = useContext(CartContext);

  // --- 상태 관리 ---
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isDescOpen, setIsDescOpen] = useState(true);
  const [isShippingOpen, setIsShippingOpen] = useState(false);
  const [isCareOpen, setIsCareOpen] = useState(false);
  const [mainImage, setMainImage] = useState('');

  // 1. 화면 켜질 때 백엔드(DB)에서 상품 데이터 가져오기
  useEffect(() => {
    fetch(`https://studio-f-h-backend.onrender.com/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
      })
      .catch((err) => console.error('상세 데이터 가져오기 에러:', err));
  }, [id]);

  // 2. 데이터 가져오면 메인 썸네일 세팅하기
  useEffect(() => {
    if (product && product.thumbnails) {
      setMainImage(product.thumbnails[0]);
      setQuantity(1); 
    }
  }, [product]);

  // 가격 콤마 표시 함수
  const formatPrice = (price) => {
    return `₩${price.toLocaleString()}`;
  };

  // 수량 조절 함수
  const handleQuantity = (type) => {
    if (type === 'minus' && quantity > 1) setQuantity(quantity - 1);
    if (type === 'plus') setQuantity(quantity + 1);
  };

  // 🛠️ 공통 로직: 장바구니 배열에 상품을 실제로 추가하는 함수
  const processAddToCart = () => {
    const existingItem = cartItems.find((item) => item.id === product.id);
    if (existingItem) {
      setCartItems(cartItems.map((item) => 
        item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
      ));
    } else {
      const cartItem = { 
        id: product.id, 
        name: product.name, 
        price: product.price, 
        material: product.material, 
        img: product.thumbnails[0], 
        quantity 
      };
      setCartItems([...cartItems, cartItem]);
    }
  };

  // 🛒 장바구니 담기 (화면 이동 없음)
  const handleAddToCart = () => {
    processAddToCart();
    alert(`${product.name} 상품이 장바구니에 담겼습니다.\n(우측 상단 CART에서 확인 가능합니다)`);
  };

  // 🚀 바로 구매하기 (장바구니 담고 즉시 이동)
  const handleBuyNow = () => {
    processAddToCart();
    navigate('/cart'); // 바로 결제 페이지로 쏴줍니다!
  };

  // 로딩 화면 (데이터 오기 전)
  if (!product) {
    return (
      <PageWrapper>
        <Navbar />
        <div style={{ textAlign: 'center', paddingTop: '200px' }}>상품 정보를 불러오는 중입니다...</div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <Navbar />
      <Container>
        <Breadcrumb>
          <Link to="/">HOME</Link> / <Link to="/shop">SHOP</Link> / {product.category}
        </Breadcrumb>

        <TopSection>
          {/* 왼쪽: 이미지 갤러리 */}
          <ImageGallery>
            <ThumbnailList>
              <Arrow>▲</Arrow>
              {product.thumbnails.map((imgUrl, index) => (
                <Thumb 
                  key={index} 
                  src={imgUrl} 
                  alt={`썸네일 ${index + 1}`} 
                  onClick={() => setMainImage(imgUrl)} 
                />
              ))}
              <Arrow>▼</Arrow>
            </ThumbnailList>
            
            <MainImage>
              <img src={mainImage} alt={product.name} />
            </MainImage>
          </ImageGallery>

          {/* 오른쪽: 상품 정보 */}
          <InfoSection>
            <Title>{product.name}</Title>
            <Price>{formatPrice(product.price)}</Price>

            <AccordionGroup>
              <AccordionItem>
                <AccordionHeader onClick={() => setIsDescOpen(!isDescOpen)}>
                  <span>DESCRIPTION</span>
                  <span>{isDescOpen ? '−' : '+'}</span>
                </AccordionHeader>
                {isDescOpen && (
                  <AccordionContent>
                    <p style={{ whiteSpace: 'pre-wrap' }}>{product.description}</p>
                    <div className="spec-item"><strong>Material:</strong> {product.material}</div>
                    <div className="spec-item"><strong>Stone:</strong> {product.stone}</div>
                    <div className="spec-item"><strong>Color:</strong> {product.color}</div>
                  </AccordionContent>
                )}
              </AccordionItem>

              <AccordionItem>
                <AccordionHeader onClick={() => setIsShippingOpen(!isShippingOpen)}>
                  <span>SHIPPING</span>
                  <span>{isShippingOpen ? '−' : '+'}</span>
                </AccordionHeader>
                {isShippingOpen && (
                  <AccordionContent>
                    - 50,000원 이상 구매 시 무료배송<br />
                    - 기본 배송비 3,000원<br />
                    - 제주/도서산간 지역 추가 운임 발생
                  </AccordionContent>
                )}
              </AccordionItem>
            </AccordionGroup>

            <QuantityWrapper>
              <label>QUANTITY</label>
              <QuantitySelector>
                <button onClick={() => handleQuantity('minus')}>−</button>
                <span>{quantity}</span>
                <button onClick={() => handleQuantity('plus')}>+</button>
              </QuantitySelector>
            </QuantityWrapper>

            {/* ✨ 수정된 구매 버튼 그룹 ✨ */}
            <ButtonGroup>
              <CartBtn onClick={handleAddToCart}>ADD TO CART</CartBtn>
              <BuyBtn onClick={handleBuyNow}>BUY NOW</BuyBtn>
            </ButtonGroup>
          </InfoSection>
        </TopSection>

        {/* 하단: 상세 이미지들 */}
        <BottomImages>
          {product.detailImages.map((imgUrl, index) => (
            <img key={index} src={imgUrl} alt={`${product.name} 상세 이미지 ${index + 1}`} />
          ))}
        </BottomImages>

        {/* 하단: 스펙 설명 섹션 */}
        <SpecTextSection>
          {product.name} <br />
          Material : {product.material} <br />
          Stone : {product.stone} <br />
          Color : {product.color}
        </SpecTextSection>
        <Divider />

        <CareSection>
          <h3>JEWELRY CARE</h3>
          - 모든 주얼리는 습기, 화장품, 향수 등에 약하므로 착용 후 부드러운 천으로 닦아 보관해 주세요.<br />
          - 스크래치 방지를 위해 개별 폴리백이나 케이스에 보관하는 것을 권장합니다.<br />
          - 실버 제품의 변색은 자연스러운 현상이며, 전용 폴리싱 천으로 관리해 주시면 됩니다.
        </CareSection>

      </Container>
      <Footer />
    </PageWrapper>
  );
}

/* =======================================
   👇 여기서부터는 고객님의 CSS 스타일 코드입니다
   ======================================= */
const PageWrapper = styled.div`
  background-color: #000;
  color: #fff;
  min-height: 100vh;
  padding-top: 100px;
`;

const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 50px;

  @media (max-width: 768px) { padding: 0 20px; }
`;

const Breadcrumb = styled.div`
  font-size: 10px;
  color: #888;
  letter-spacing: 1px;
  margin-bottom: 40px;
  
  a { color: #888; text-decoration: none; &:hover { color: #fff; } }
`;

const TopSection = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  margin-bottom: 100px;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr; 
    gap: 40px;
  }
`;

const ImageGallery = styled.div`
  display: flex;
  gap: 20px;
  height: 600px;

  @media (max-width: 768px) {
    flex-direction: column-reverse; 
    height: auto;
  }
`;

const ThumbnailList = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
  width: 60px;

  @media (max-width: 768px) {
    flex-direction: row;
    width: 100%;
    justify-content: center;
  }
`;

const Arrow = styled.div`
  cursor: pointer;
  color: #555;
  &:hover { color: #fff; }
  @media (max-width: 768px) { display: none; } 
`;

const Thumb = styled.img`
  width: 60px;
  height: 60px;
  object-fit: contain;
  cursor: pointer;
  opacity: 0.5;
  transition: opacity 0.3s;
  background-color: #1a1a1a;

  &:hover { opacity: 1; }
`;

const MainImage = styled.div`
  flex: 1;
  background-color: #080808;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;

  img { width: 100%; height: 100%; object-fit: contain; }
  
  @media (max-width: 768px) { aspect-ratio: 1/1; }
`;

const InfoSection = styled.div`
  display: flex;
  flex-direction: column;
`;

const Title = styled.h1`
  font-size: 32px;
  letter-spacing: 2px;
  margin: 0 0 15px 0;
  line-height: 1.2;
`;

const Price = styled.div`
  font-size: 16px;
  margin-bottom: 40px;
`;

const AccordionGroup = styled.div`
  border-top: 1px solid #333;
  margin-bottom: 40px;
`;

const AccordionItem = styled.div`
  border-bottom: 1px solid #333;
`;

const AccordionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 20px 0;
  cursor: pointer;
  font-size: 12px;
  letter-spacing: 1px;
  font-weight: bold;
`;

const AccordionContent = styled.div`
  padding-bottom: 20px;
  font-size: 12px;
  color: #aaa;
  line-height: 1.8;

  .spec-item { margin-top: 15px; }
  strong { color: #fff; font-weight: normal; }
`;

const QuantityWrapper = styled.div`
  margin-top: 30px;
  label { display: block; color: #fff; margin-bottom: 10px; font-weight: bold; }
`;

const QuantitySelector = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid #333;
  width: 120px;
  justify-content: space-between;
  
  button {
    background: none; border: none; color: #fff; font-size: 16px; cursor: pointer; padding: 10px 15px;
  }
  span { font-size: 14px; color: #fff; }
`;

const ButtonGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-top: 20px;
`;

const CartBtn = styled.button`
  width: 100%; padding: 18px; background: #fff; color: #000;
  border: none; font-weight: bold; letter-spacing: 1px; cursor: pointer;
  &:hover { opacity: 0.8; }
`;

const BuyBtn = styled.button`
  width: 100%; padding: 18px; background: #000; color: #fff;
  border: 1px solid #333; font-weight: bold; letter-spacing: 1px; cursor: pointer;
  &:hover { border-color: #fff; }
`;

const BottomImages = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 80px;

  img { width: 100%; max-width: 800px; margin: 0 auto; display: block; }
`;

const SpecTextSection = styled.div`
  text-align: center;
  font-size: 14px;
  line-height: 2.5;
  color: #ccc;
  margin-bottom: 60px;
`;

const Divider = styled.div`
  width: 30px;
  height: 1px;
  background-color: #555;
  margin: 0 auto 60px;
`;

const CareSection = styled.div`
  text-align: center;
  font-size: 13px;
  line-height: 2.5;
  color: #aaa;
  margin-bottom: 100px;

  h3 { font-size: 18px; font-weight: normal; color: #fff; margin-bottom: 30px; }
`;