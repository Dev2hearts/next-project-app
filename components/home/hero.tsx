import React from 'react';
import Animation from './animation';
import Link from 'next/link';

const Hero = () => {
  return (
    <>
      <div className="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
        <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium text-gray-900">
          화면부터 서버, 배포까지 만드는
          <br className="hidden lg:inline-block" /> 풀스택 개발자 박지성입니다.
        </h1>
        <div className="mb-8 space-y-4 leading-relaxed">
          <p>
            React로 쇼핑몰과 관리자 페이지를 만들며 웹 개발을 시작했습니다.
            최근에는 운영 중인 서비스의 백엔드를 Spring Boot와 MySQL로 이전하고,
            Google Cloud에 배포했습니다.
          </p>
          <ul className="space-y-2">
            <li>
              <strong>Frontend</strong> : React, Next.js, TypeScript로 화면을
              만들고 소셜 로그인, 상품 관리, 검색 기능을 구현했습니다.
            </li>
            <li>
              <strong>Backend</strong> : Java와 Spring Boot로 API를 개발하고 JWT
              인증, 데이터 구조 설계, 조회 성능 개선을 다뤘습니다.
            </li>
            <li>
              <strong>Infra</strong> : Google Cloud에 서버와 데이터베이스를
              구성하고 도메인, HTTPS, 자동 백업까지 연결했습니다.
            </li>
          </ul>
          <p>
            화면과 서버를 모두 다뤄 본 경험을 바탕으로, API를 만들 때도 화면에서
            어떻게 쓰일지 함께 생각합니다. 백엔드 이전 작업에서는 자동 테스트를
            1만 건 이상 만들고, 데이터 이전을 10회 넘게 연습한 뒤 운영에
            반영했습니다.
          </p>
          <p>
            개발에 앞서 스마트 팩토리 현장에서 PLC와 CNC 설비를 연동하고 MES를
            운용했습니다. 그래서 현장에서 데이터가 어떻게 만들어지고 쓰이는지
            이해하고 개발합니다. 분석부터 구현, 테스트까지 AI 코딩 도구도
            적극적으로 활용합니다.
          </p>
        </div>
        <div className="flex justify-center">
          <Link href="/projects" className="btn-project">
            프로젝트 보러가기
          </Link>
        </div>
      </div>
      <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
        <Animation />
      </div>
    </>
  );
};

export default Hero;
