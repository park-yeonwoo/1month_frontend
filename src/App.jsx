// src/App.jsx

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom'; 

// Pages 폴더에서 컴포넌트 임포트 (기존 및 추가된 페이지)
import LandingPage from './pages/landingpage'; 
import ArtworksPage from './pages/artworkspage';
import GuestbookPage from './pages/guestbookspage';

// 💡 임시로 추가하는 페이지 컴포넌트 (나중에 실제 파일로 분리해야 함)
// 이 파일들을 src/pages 폴더에 별도로 만들어주세요 (예: src/pages/ExhibitionsPage.jsx)

const ExhibitionsPage = () => <div style={{padding: '50px', textAlign: 'center'}}><h2>Exhibitions Page</h2><p>여기에 전시 목록 콘텐츠를 추가합니다.</p></div>;
const AboutPage = () => <div style={{padding: '50px', textAlign: 'center'}}><h2>About Page</h2><p>여기에 작가 및 전시 소개 콘텐츠를 추가합니다.</p></div>;
const ContactPage = () => <div style={{padding: '50px', textAlign: 'center'}}><h2>Contact Page</h2><p>여기에 연락처 및 문의 양식을 추가합니다.</p></div>;
const VisitorsBookPage = () => <div style={{padding: '50px', textAlign: 'center'}}><h2>Visitors' book</h2><p>여기에 방명록 페이지 콘텐츠를 추가합니다.</p></div>;


import './App.css'; // 전역 스타일 및 랜딩 페이지 스타일 포함

function App() {
  return (
    <BrowserRouter> 
      <div className="App cloud-background">
        
        {/* 네비게이션에 있던 모든 항목의 경로를 <Routes>에 추가합니다. */}
        <Routes>
          {/* 메인 랜딩 페이지 */}
          <Route path="/" element={<LandingPage />} /> 

          {/* 기존 페이지 */}
          <Route path="/artworks" element={<ArtworksPage />} />
          <Route path="/guestbook" element={<GuestbookPage />} />

          {/* 💡 새로 추가된 네비게이션 항목 경로 */}
          <Route path="/exhibitions" element={<ExhibitionsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/visitors-book" element={<VisitorsBookPage />} />
        </Routes>
        
      </div>
    </BrowserRouter>
  );
}

export default App;