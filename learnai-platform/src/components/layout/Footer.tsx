import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Button } from '../ui';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">AI</span>
              </div>
              <span className="text-xl lg:text-2xl font-bold">LearnAI</span>
            </div>
            <p className="text-gray-400 text-base lg:text-lg">
              세계 최고의 AI 학습 플랫폼으로 미래를 준비하세요.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Product */}
          <div className="space-y-4">
            <h3 className="text-lg lg:text-xl font-semibold">제품</h3>
            <ul className="space-y-2 text-gray-400 text-base lg:text-lg">
              <li>
                <RouterLink to="/components" className="hover:text-white">
                  컴포넌트 라이브러리
                </RouterLink>
              </li>
              <li>
                <a href="#" className="hover:text-white">AI 코스</a>
              </li>
              <li>
                <a href="#" className="hover:text-white">모바일 앱</a>
              </li>
              <li>
                <a href="#" className="hover:text-white">API</a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h3 className="text-lg lg:text-xl font-semibold">회사</h3>
            <ul className="space-y-2 text-gray-400 text-base lg:text-lg">
              <li>
                <a href="#" className="hover:text-white">소개</a>
              </li>
              <li>
                <a href="#" className="hover:text-white">팀</a>
              </li>
              <li>
                <a href="#" className="hover:text-white">채용</a>
              </li>
              <li>
                <a href="#" className="hover:text-white">뉴스</a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="text-lg lg:text-xl font-semibold">지원</h3>
            <ul className="space-y-2 text-gray-400 text-base lg:text-lg">
              <li>
                <a href="#" className="hover:text-white">도움말</a>
              </li>
              <li>
                <a href="#" className="hover:text-white">문의하기</a>
              </li>
              <li>
                <a href="#" className="hover:text-white">개인정보처리방침</a>
              </li>
              <li>
                <a href="#" className="hover:text-white">이용약관</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm lg:text-base">
            © 2024 LearnAI. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0">
            <Button variant="outline" size="sm" className="text-white border-gray-600 hover:bg-gray-800 text-sm lg:text-base">
              뉴스레터 구독
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
