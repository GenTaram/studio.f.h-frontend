import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import Navbar from '../../components/layout/navbar';
import Footer from '../../components/layout/Footer';

export default function Admin() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. 화면 켜질 때 전체 주문 내역 가져오기
  useEffect(() => {
    fetch('https://studio-f-h-backend.onrender.com/api/orders')
      .then((res) => res.json())
      .then((data) => {
        // 🚨 백엔드가 보낸 진짜 데이터의 정체를 콘솔에 찍어봅니다!
        console.log('백엔드에서 도착한 데이터:', data);

        // 데이터가 배열(리스트) 형태인지 검사하고 넣습니다.
        if (Array.isArray(data)) {
          setOrders(data);
        } else if (data.data && Array.isArray(data.data)) {
          // 혹시 { data: [...] } 형태로 감싸져 왔을 경우를 대비
          setOrders(data.data); 
        } else {
          // 배열이 아니라면 억지로 넣지 않고 빈 배열로 둡니다 (에러 방지)
          console.error('배열 형태가 아닙니다! 확인 필요:', data);
          setOrders([]); 
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('주문 내역 불러오기 실패:', err);
        setLoading(false);
      });
  }, []);

  // 날짜 예쁘게 변환하는 함수
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit'
    });
  };

  return (
    <PageWrapper>
      <Navbar />
      <Container>
        <Header>
          <Title>ADMIN DASHBOARD</Title>
          <SubTitle>주문 관리 및 현황</SubTitle>
        </Header>

        {loading ? (
          <Loading>주문 데이터를 불러오는 중입니다...</Loading>
        ) : (
          <TableWrapper>
            <Table>
              <thead>
                <tr>
                  <th>주문일시</th>
                  <th>주문자(이메일)</th>
                  <th>주문 상품</th>
                  <th>결제 금액</th>
                  <th>상태</th>
                </tr>
              </thead>
              <tbody>
                {orders.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={{ textAlign: 'center', padding: '50px 0' }}>
                      아직 들어온 주문이 없습니다.
                    </td>
                  </tr>
                ) : (
                  orders.map((order) => (
                    <tr key={order._id}>
                      <td>{formatDate(order.createdAt || new Date())}</td>
                      <td>{order.user_email || '비회원'}</td>
                      <td>
                        {order.order_items && order.order_items.length > 0 ? (
                          <span>
                            {order.order_items[0].name} 
                            {order.order_items.length > 1 && ` 외 ${order.order_items.length - 1}건`}
                          </span>
                        ) : (
                          '상품 정보 없음'
                        )}
                      </td>
                      <td>₩{order.total_price?.toLocaleString()}</td>
                      <td><StatusBadge>결제완료</StatusBadge></td>
                    </tr>
                  ))
                )}
              </tbody>
            </Table>
          </TableWrapper>
        )}
      </Container>
      <Footer />
    </PageWrapper>
  );
}

/* --- 스타일 코드 --- */
const PageWrapper = styled.div`
  background-color: #000;
  color: #fff;
  min-height: 100vh;
  padding-top: 120px;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 50px;
  @media (max-width: 768px) { padding: 0 20px; }
`;

const Header = styled.div`
  margin-bottom: 50px;
  border-bottom: 1px solid #333;
  padding-bottom: 20px;
`;

const Title = styled.h1`
  font-size: 28px;
  letter-spacing: 2px;
  margin: 0 0 10px 0;
`;

const SubTitle = styled.p`
  color: #888;
  font-size: 14px;
  margin: 0;
`;

const Loading = styled.div`
  text-align: center;
  padding: 100px 0;
  color: #888;
`;

const TableWrapper = styled.div`
  overflow-x: auto; /* 모바일에서 표 가로 스크롤 */
  margin-bottom: 100px;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-size: 14px;

  th, td {
    padding: 20px;
    border-bottom: 1px solid #222;
  }

  th {
    color: #888;
    font-weight: normal;
    text-transform: uppercase;
    letter-spacing: 1px;
    background-color: #0a0a0a;
  }

  tr:hover td {
    background-color: #111; /* 마우스 올렸을 때 살짝 밝아짐 */
  }
`;

const StatusBadge = styled.span`
  background-color: #1e3a8a; /* 딥 블루 */
  color: #bfdbfe;
  padding: 5px 10px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: bold;
`;