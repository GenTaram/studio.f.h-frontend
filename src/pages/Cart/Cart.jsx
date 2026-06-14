import React, { useContext } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/navbar'; // 대소문자 오류 나면 navbar로 수정하세요!
import { CartContext } from '../../context/CartContext';
import Footer from '../../components/layout/Footer';

export default function Cart() {
  // 1. 보관함(Context)에서 장바구니 데이터와 업데이트 함수를 꺼내옵니다.
  const { cartItems, setCartItems } = useContext(CartContext);

  // 2. 수량 변경 함수
  const handleQuantity = (id, type) => {
    setCartItems(cartItems.map(item => {
      if (item.id === id) {
        if (type === 'minus' && item.quantity > 1) return { ...item, quantity: item.quantity - 1 };
        if (type === 'plus') return { ...item, quantity: item.quantity + 1 };
      }
      return item;
    }));
  };

  // 3. 상품 삭제 함수
  const handleRemove = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  // 4. 결제 금액 계산
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = cartItems.length > 0 ? 3000 : 0; // 상품이 하나라도 있으면 배송비 3000원
  const total = subtotal + shipping;

  // 🛒 진짜 결제창 띄우는 장바구니 결제 함수 (최종.찐막.진짜최종)
  const handleCheckout = async () => {
    if (cartItems.length === 0) {
      alert('장바구니가 비어 있습니다. 상품을 먼저 담아주세요!');
      return;
    }

    const storedUser = localStorage.getItem('user');
    const userEmail = storedUser ? JSON.parse(storedUser).email : '비회원';
    const userName = storedUser ? JSON.parse(storedUser).name : '비회원';

    // 🚨 1. 여기에 방금 찾은 imp 코드를 넣으세요! (예: "imp12345678")
    const IMP = window.IMP;
    IMP.init("imp28247637"); // <--- 복사한 imp 코드로 변경!!!

    const merchant_uid = `mid_${new Date().getTime()}`;

    const orderName = cartItems.length > 1
      ? `${cartItems[0].name} 외 ${cartItems.length - 1}건`
      : cartItems[0].name;
      
    localStorage.setItem("tempOrderData", JSON.stringify({
      total_price: total,
      order_items: cartItems,
      user_email: userEmail
    }));
    // 2. 포트원 결제창 호출 데이터 (가장 안정적인 기본 카카오페이 셋팅)
    const data = {
      pg: "kakaopay",            // 카카오페이로 롤백!
      pay_method: "card",
      merchant_uid: merchant_uid,
      name: orderName,
      //amount: total,
      amount: 100,
      buyer_email: userEmail,
      buyer_name: userName,
      buyer_tel: "010-0000-0000",
      m_redirect_url: window.location.origin + "/mypage"
    };

    // 3. 결제창 띄우기
    IMP.request_pay(data, async (rsp) => {
      if (rsp.success) {
        try {
          const response = await fetch('https://studio-f-h-backend.onrender.com/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              total_price: total,
              order_items: cartItems,
              user_email: userEmail
            })
          });

          if (response.ok) {
            alert(`결제가 성공적으로 완료되었습니다! 🎉\n(카카오페이 결제금액: ${rsp.paid_amount}원)`);
            setCartItems([]);
          } else {
            alert('DB 저장 중 에러가 발생했습니다.');
          }
        } catch (error) {
          console.error('서버 연결 에러:', error);
          alert('서버와 연결할 수 없습니다.');
        }
      } else {
        alert(`결제가 취소되었거나 실패했습니다. (원인: ${rsp.error_msg})`);
      }
    });
  };

  return (
    <PageWrapper>
      <Navbar />

      <Container>
        <Header>
          <HugeTitle>CART</HugeTitle>
          <SubText>YOUR SELECTED OBJECTS.</SubText>
        </Header>

        <CartLayout>
          {/* 좌측: 상품 목록 */}
          <ItemList>
            {cartItems.length === 0 ? (
              <EmptyMessage>장바구니가 비어 있습니다.</EmptyMessage>
            ) : (
              cartItems.map(item => (
                <CartItem key={item.id}>
                  <ItemImage>
                    <img src={item.img} alt={item.name} onError={(e) => e.target.style.display = 'none'} />
                  </ItemImage>

                  <ItemDetails>
                    <InfoTop>
                      <ItemName>{item.name}</ItemName>
                      <ItemSpec>{item.material}</ItemSpec>
                      {/* 사이즈 데이터는 아직 없으므로 제외했습니다 */}
                      <ItemPrice>₩{item.price.toLocaleString()}</ItemPrice>
                    </InfoTop>

                    <InfoBottom>
                      <RemoveBtn onClick={() => handleRemove(item.id)}>REMOVE</RemoveBtn>

                      <QuantityControl>
                        <button onClick={() => handleQuantity(item.id, 'minus')}>−</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => handleQuantity(item.id, 'plus')}>+</button>
                      </QuantityControl>

                      <ItemTotalPrice>₩{(item.price * item.quantity).toLocaleString()}</ItemTotalPrice>
                    </InfoBottom>
                  </ItemDetails>
                </CartItem>
              ))
            )}
          </ItemList>

          {/* 우측: 주문 요약 */}
          <SummaryBox>
            <SummaryTitle>ORDER SUMMARY</SummaryTitle>

            <SummaryRow>
              <span>SUBTOTAL</span>
              <span>₩{subtotal.toLocaleString()}</span>
            </SummaryRow>
            <SummaryRow>
              <span>SHIPPING</span>
              <span>₩{shipping.toLocaleString()}</span>
            </SummaryRow>

            <Divider />

            <TotalRow>
              <span>TOTAL</span>
              <span>₩{total.toLocaleString()}</span>
            </TotalRow>

            <TaxNotice>TAXES AND SHIPPING CALCULATED AT CHECKOUT.</TaxNotice>

            <CheckoutBtn onClick={handleCheckout}>
              CHECK OUT
            </CheckoutBtn>

            <ContinueLink to="/shop">CONTINUE SHOPPING</ContinueLink>
          </SummaryBox>
        </CartLayout>
      </Container>

      <Footer />
    </PageWrapper>
  );
}

// ==========================================
// CSS 디자인 코드는 고객님이 작성하신 그대로 완벽합니다!
// ==========================================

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
  padding: 150px 50px 100px;
  flex: 1;

  @media (max-width: 768px) { padding: 100px 20px 80px; }
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 80px;
`;

const HugeTitle = styled.h1`
  font-size: 6vw;
  font-weight: 900;
  letter-spacing: -2px;
  margin: 0 0 10px 0;

  @media (max-width: 768px) { font-size: 12vw; }
`;

const SubText = styled.p`
  font-size: 14px;
  font-weight: bold;
  letter-spacing: 1px;
`;

const CartLayout = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 50px;

  @media (max-width: 1024px) {
    flex-direction: column; 
  }
`;

const ItemList = styled.div`
  flex: 2; 
  display: flex;
  flex-direction: column;
  gap: 30px;
  border: 1px solid #222;
  padding: 30px;
`;

const EmptyMessage = styled.div`
  text-align: center; padding: 50px; color: #888;
`;

const CartItem = styled.div`
  display: flex;
  gap: 30px;
  padding-bottom: 30px;
  border-bottom: 1px solid #222;

  &:last-child { border-bottom: none; padding-bottom: 0; }

  @media (max-width: 768px) {
    flex-direction: column; 
  }
`;

const ItemImage = styled.div`
  width: 200px;
  height: 200px;
  background-color: #080808;
  display: flex; justify-content: center; align-items: center;

  img { width: 100%; height: 100%; object-fit: cover; }

  @media (max-width: 768px) { width: 100%; height: auto; aspect-ratio: 1/1; }
`;

const ItemDetails = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const InfoTop = styled.div`
  display: flex; flex-direction: column; gap: 10px;
`;

const ItemName = styled.h3`
  font-size: 16px; margin: 0 0 5px;
`;

const ItemSpec = styled.p`
  font-size: 12px; color: #888; margin: 0;
`;

const ItemPrice = styled.div`
  font-size: 16px; font-weight: bold; margin-top: 10px;
`;

const InfoBottom = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 30px;

  @media (max-width: 768px) {
    flex-wrap: wrap; gap: 20px;
  }
`;

const RemoveBtn = styled.button`
  background: none; border: none; color: #888; font-size: 12px;
  text-decoration: underline; cursor: pointer; padding: 0;
  &:hover { color: #fff; }
`;

const QuantityControl = styled.div`
  display: flex; align-items: center; border: 1px solid #333;
  width: 100px; justify-content: space-between;
  
  button {
    background: none; border: none; color: #fff; font-size: 16px; cursor: pointer; padding: 8px 12px;
  }
  span { font-size: 14px; }
`;

const ItemTotalPrice = styled.div`
  font-size: 16px; font-weight: bold;
`;

const SummaryBox = styled.div`
  flex: 1;
  border: 1px solid #222;
  padding: 40px;
  position: sticky;
  top: 150px; 

  @media (max-width: 1024px) {
    width: 100%; position: static; box-sizing: border-box;
  }
`;

const SummaryTitle = styled.h3`
  font-size: 16px; margin: 0 0 40px 0; letter-spacing: 1px;
`;

const SummaryRow = styled.div`
  display: flex; justify-content: space-between; font-size: 14px; margin-bottom: 20px; color: #ccc;
`;

const Divider = styled.div`
  height: 1px; background-color: #333; margin: 30px 0;
`;

const TotalRow = styled.div`
  display: flex; justify-content: space-between; font-size: 20px; font-weight: bold; margin-bottom: 15px;
`;

const TaxNotice = styled.p`
  font-size: 10px; color: #666; margin-bottom: 40px; line-height: 1.5;
`;

const CheckoutBtn = styled.button`
  width: 100%; padding: 20px; background: #fff; color: #000;
  border: none; font-weight: bold; font-size: 14px; letter-spacing: 1px; cursor: pointer;
  margin-bottom: 20px; transition: opacity 0.3s;
  &:hover { opacity: 0.8; }
`;

const ContinueLink = styled(Link)`
  display: block; text-align: center; color: #888; font-size: 12px;
  text-decoration: underline; text-underline-offset: 4px;
  &:hover { color: #fff; }
`;

