/*const express = require('express');
const path = require('path');
const app = express();

// JSON 데이터 파싱을 위한 설정
app.use(express.json());*/

// API 라우터 (예: /api/login, /api/cart 등 백엔드 기능)
// app.use('/api', require('./server/routes')); 

// ----------------------------------------------------
// 프론트엔드에서 GET /api/products 로 요청하면 DB에서 데이터를 꺼내줌
/*app.get('/api/products', async (req, res) => {
  try {
    // 💡 실제 본인의 MySQL에 있는 테이블 이름(products)에 맞게 수정하세요.
    const [rows] = await pool.query('SELECT * FROM products'); 
    res.json(rows); // 프론트엔드로 데이터 보내기
  } catch (error) {
    console.error('DB 조회 에러:', error);
    res.status(500).json({ message: '서버 오류가 발생했습니다.' });
  }
});*/
// ----------------------------------------------------

// 리액트 정적 파일 제공 (build 폴더)
/*app.use(express.static(path.join(__dirname, 'build')));

// 리액트 라우터를 위한 처리 (API나 정적 파일 외의 모든 요청은 index.html을 보냄)
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'build/index.html'));
});

app.listen(8080, () => {
  console.log('서버가 8080 포트에서 실행 중입니다!');
});*/