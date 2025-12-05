// src/pages/landingpage.jsx

import React from 'react';
// 💡 1. 'react-router-dom'에서 Link 컴포넌트를 임포트해야 합니다.
import { Link } from 'react-router-dom'; 

const LandingPage = () => {
  return (
    <div className="landing-container">
      
      {/* 네비게이션 바: <a> 대신 <Link>를 사용하여 클라이언트 측 라우팅을 구현합니다. */}
      <nav className="navbar">
        {/* 💡 2. href="경로" 대신 to="/경로"를 사용합니다. */}
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/exhibitions" className="nav-link">Exhibitions</Link>
        <Link to="/about" className="nav-link">About</Link>
        <Link to="/contact" className="nav-link">Contact</Link>
        <Link to="/visitors-book" className="nav-link">Visitors' book</Link>
      </nav>

      {/* 메인 제목 */}
      <h1 className="main-title">1 month</h1>

      {/* 버튼: <Link>로 버튼을 감싸서 클릭 시 페이지 이동이 발생하도록 합니다. */}
      {/* 💡 3. 버튼에 라우팅 기능을 부여하고, '/exhibitions' 경로로 이동하도록 설정합니다. */}
      <Link to="/exhibitions" className="view-button-link"> 
        <button className="view-button">
          View Exhibition
        </button>
      </Link>

    </div>
  );
};

export default LandingPage;