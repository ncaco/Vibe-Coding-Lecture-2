import React from 'react';
import { Link } from '../ui';
import { Brain, Menu } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Brain className="h-8 w-8 text-primary-500 mr-2" />
            <span className="text-xl font-bold text-gray-900">LearnAI</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/" variant="outline">홈</Link>
            <Link href="/courses" variant="outline">AI⁠ 기⁠초</Link>
            <Link href="/tools" variant="outline">AI 도구</Link>
            <Link href="/enterprise" variant="outline">기업 교육</Link>
            <Link href="/certification" variant="outline">자격증</Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <Link href="/login" variant="secondary">로그인</Link>
            <Link href="/register" variant="primary">시작하기</Link>
            
            {/* Mobile menu button */}
            <button className="md:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
