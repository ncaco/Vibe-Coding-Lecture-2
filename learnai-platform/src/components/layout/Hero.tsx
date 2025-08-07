import React from 'react';
import { Button } from '../ui';
import { Code, ArrowRight } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';

interface HeroProps {
  title: string;
  subtitle: string;
  showComponentsLink?: boolean;
}

const Hero: React.FC<HeroProps> = ({ 
  title, 
  subtitle, 
  showComponentsLink = false 
}) => {
  return (
    <section className="bg-gradient-to-br from-primary-50 to-secondary-50 py-16 lg:py-20">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
            {title}
          </h1>
          <p className="text-xl lg:text-2xl text-gray-600 mb-8">
            {subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8 items-center">
            <Button size="lg" className="text-lg px-8 py-4 flex-shrink-0">
              <span className="flex items-center">
                시작하기
                <ArrowRight className="h-5 w-5 ml-2 flex-shrink-0" />
              </span>
            </Button>
            <Button variant="secondary" size="lg" className="text-lg px-8 py-4 flex-shrink-0">
              <span>계정이 이미 있습니다</span>
            </Button>
          </div>
          {showComponentsLink && (
            <div className="mt-8">
              <RouterLink to="/components" className="inline-flex items-center text-primary-500 hover:text-primary-700 font-medium">
                <Code className="h-5 w-5 mr-2" />
                UI 컴포넌트 라이브러리 보기
              </RouterLink>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
