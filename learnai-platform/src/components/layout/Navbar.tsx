import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Button } from '../ui';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <RouterLink to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">AI</span>
            </div>
            <span className="text-xl lg:text-2xl font-bold text-gray-900">LearnAI</span>
          </RouterLink>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <RouterLink to="/" className="text-gray-600 hover:text-gray-900 font-medium text-base lg:text-lg">
              홈
            </RouterLink>
            <RouterLink to="/components" className="text-gray-600 hover:text-gray-900 font-medium text-base lg:text-lg">
              컴포넌트
            </RouterLink>
            <RouterLink to="#" className="text-gray-600 hover:text-gray-900 font-medium text-base lg:text-lg">
              코스
            </RouterLink>
            <RouterLink to="#" className="text-gray-600 hover:text-gray-900 font-medium text-base lg:text-lg">
              가격
            </RouterLink>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="secondary" size="sm" className="text-sm lg:text-base">
              로그인
            </Button>
            <Button size="sm" className="text-sm lg:text-base">
              시작하기
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-md text-gray-600 hover:text-gray-900"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <RouterLink 
                to="/" 
                className="text-gray-600 hover:text-gray-900 font-medium text-base"
                onClick={() => setIsMenuOpen(false)}
              >
                홈
              </RouterLink>
              <RouterLink 
                to="/components" 
                className="text-gray-600 hover:text-gray-900 font-medium text-base"
                onClick={() => setIsMenuOpen(false)}
              >
                컴포넌트
              </RouterLink>
              <RouterLink 
                to="#" 
                className="text-gray-600 hover:text-gray-900 font-medium text-base"
                onClick={() => setIsMenuOpen(false)}
              >
                코스
              </RouterLink>
              <RouterLink 
                to="#" 
                className="text-gray-600 hover:text-gray-900 font-medium text-base"
                onClick={() => setIsMenuOpen(false)}
              >
                가격
              </RouterLink>
              <div className="flex flex-col space-y-2 pt-4 border-t">
                <Button variant="secondary" size="sm" className="w-full text-base">
                  로그인
                </Button>
                <Button size="sm" className="w-full text-base">
                  시작하기
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
