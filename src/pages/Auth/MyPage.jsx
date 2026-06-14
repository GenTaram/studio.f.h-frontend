import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../../components/layout/navbar'; // 경로가 다르면 수정해주세요!
import Footer from '../../components/layout/Footer';

export default function MyPage() {
  const navigate = useNavigate();
  const location = useLocation(); // 현재 주소창 확인을 위해 사용
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // ✨ [추가된 부분] 0. 모바일 결제 후 돌아왔을 때 DB에 저장하는 로직
  useEffect(() => {
    // 1. 모바일 결제 후 돌아왔는지 주소창 확인 (?imp_success=true)
    const params = new URLSearchParams(location.search);
    const isSuccess = params.get("imp_success");

    if (isSuccess === "true") {
      // 2. 아까 Cart.jsx에서 싸둔 짐(임시 데이터) 꺼내기
      const tempOrder = localStorage.getItem("tempOrderData");
      
      if (tempOrder) {
        const orderData = JSON.parse(tempOrder);

        // 3. 백엔드로 주문 내역 쏘기!!
        fetch('https://studio-f-h-backend.onrender.com/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(orderData)
        })
        .then(res => {
          if (res.ok) {
            alert('모바일 결제가 성공적으로 완료되었습니다! 🎉');
            localStorage.removeItem("tempOrderData"); // 다 쓴 짐은 버리기
            
            // 주소창에 남은 ?imp_success=true 찌꺼기 글자들 깔끔하게 지우기
            navigate('/mypage', { replace: true }); 
            
            // 방금 추가된 주문 내역이 바로 보이도록 새로고침
            window.location.reload(); 
          } else {
            alert('DB 저장 중 에러가 발생했습니다.');
          }
        });
      }
    } else if (isSuccess === "false") {
      alert('결제가 취소되었거나 실패했습니다.');
      navigate('/mypage', { replace: true });
    }
  }, [location, navigate]);


  // 1. 로그인 상태 확인 및 주문 내역 가져오기 (회원님 기존 코드 그대로!)
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    
    if (!storedUser) {
      alert('로그인이 필요한 페이지입니다.');
      navigate('/login');
      return;
    }

    const parsedUser = JSON.parse(storedUser);
    setUser(parsedUser);

    fetch(`https://studio-f-h-backend.onrender.com/api/orders/${parsedUser.email}`)
      .then((res) => {
        if (!res.ok) throw new Error('서버 응답 오류');
        return res.json();
      })
      .then((data) => {
        setOrders(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error('주문 내역 가져오기 에러:', err);
        setIsLoading(false);
      });
  }, [navigate]);

  // 날짜 포맷 함수 (예: 2024-05-21)
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}`;
  };

  if (isLoading) {
    return (
      <PageWrapper>
        <Navbar />
        <LoadingText>로딩 중...</LoadingText>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <Navbar />

      <Container>
        <Header>
          <HugeTitle>MY PAGE</HugeTitle>
          <SubText>HELLO, {user?.name?.toUpperCase()}!</SubText>
        </Header>

        <SectionTitle>ORDER HISTORY</SectionTitle>

        <OrderList>
          {orders.length === 0 ? (
            <EmptyMessage>주문 내역이 없습니다.</EmptyMessage>
          ) : (
            orders.map((order) => {
              // DB에서 가져온 JSON 데이터가 문자열일 경우를 대비해 파싱 처리
              const items = typeof order.order_items === 'string' 
                ? JSON.parse(order.order_items) 
                : order.order_items;

              return (
                <OrderCard key={order.id}>
                  {/* 주문 요약 헤더 (주문일, 번호, 상태, 총 금액) */}
                  <OrderHeader>
                    <OrderInfo>
                      <span>ORDER. {formatDate(order.created_at)}</span>
                      <span>NO. {order.id}</span>
                      <OrderStatus>{order.status || '결제완료'}</OrderStatus>
                    </OrderInfo>
                    <OrderTotal>₩{order.total_price.toLocaleString()}</OrderTotal>
                  </OrderHeader>

                  {/* 주문한 상품 목록 */}
                  <OrderItems>
                    {items.map((item, index) => (
                      <ItemRow key={index}>
                        <ItemImage>
                          <img src={item.img} alt={item.name} onError={(e) => e.target.style.display='none'} />
                        </ItemImage>
                        <ItemDetails>
                          <ItemName>{item.name}</ItemName>
                          <ItemSpec>QTY: {item.quantity}</ItemSpec>
                          <ItemPrice>₩{(item.price * item.quantity).toLocaleString()}</ItemPrice>
                        </ItemDetails>
                      </ItemRow>
                    ))}
                  </OrderItems>
                </OrderCard>
              );
            })
          )}
        </OrderList>
      </Container>

      <Footer />
    </PageWrapper>
  );
}

// ==========================================
// 시크한 STUDIO.F.H. 스타일링
// ==========================================

const PageWrapper = styled.div`
  background-color: #000;
  color: #fff;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const Container = styled.div`
  max-width: 1000px; /* 마이페이지는 조금 좁게 해서 시선 집중 */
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
  font-size: 5vw;
  font-weight: 900;
  letter-spacing: -2px;
  margin: 0 0 10px 0;

  @media (max-width: 768px) { font-size: 10vw; }
`;

const SubText = styled.p`
  font-size: 14px;
  font-weight: bold;
  letter-spacing: 1px;
  color: #aaa;
`;

const LoadingText = styled.div`
  text-align: center; padding-top: 200px; color: #888; flex: 1;
`;

const SectionTitle = styled.h3`
  font-size: 14px;
  margin-bottom: 30px;
  border-bottom: 1px solid #333;
  padding-bottom: 15px;
  letter-spacing: 1px;
`;

const OrderList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 40px;
`;

const EmptyMessage = styled.div`
  text-align: center; padding: 50px; color: #666; font-size: 12px;
`;

const OrderCard = styled.div`
  border: 1px solid #222;
  padding: 30px;
  background: #050505;
`;

const OrderHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #222;
  padding-bottom: 20px;
  margin-bottom: 20px;

  @media (max-width: 500px) {
    flex-direction: column; align-items: flex-start; gap: 10px;
  }
`;

const OrderInfo = styled.div`
  display: flex;
  gap: 20px;
  font-size: 12px;
  color: #888;
  letter-spacing: 0.5px;
`;

const OrderStatus = styled.span`
  color: #fff; /* 결제완료 글씨는 밝게 */
  font-weight: bold;
`;

const OrderTotal = styled.div`
  font-size: 16px;
  font-weight: bold;
`;

const OrderItems = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const ItemRow = styled.div`
  display: flex;
  gap: 20px;
  align-items: center;
`;

const ItemImage = styled.div`
  width: 80px;
  height: 80px;
  background-color: #111;
  display: flex; justify-content: center; align-items: center;

  img { width: 100%; height: 100%; object-fit: cover; }
`;

const ItemDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

const ItemName = styled.div`
  font-size: 14px;
`;

const ItemSpec = styled.div`
  font-size: 11px;
  color: #666;
`;

const ItemPrice = styled.div`
  font-size: 12px;
  color: #ccc;
`;