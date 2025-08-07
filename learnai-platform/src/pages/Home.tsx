import React from 'react';
import { Button, Card } from '../components/ui';
import { Navbar, Hero, Footer } from '../components/layout';
import { Brain, Play, Download, Award } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <Hero 
        title="세계 최고의 AI 학습 플랫폼"
        subtitle="LearnAI와 함께하는 학습은 재미있을 뿐 아니라, 그 효과도 입증되었어요! 짤막한 레슨으로 포인트를 획득하고 새로운 레벨을 잠금 해제하면서 실생활 AI 활용 능력을 키워보세요."
        showComponentsLink={true}
      />

      {/* Features Section */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              과학에 기반한 학습
            </h2>
            <p className="text-xl lg:text-2xl text-gray-600 max-w-5xl mx-auto">
              LearnAI는 연구를 통해 입증된 교수법과 재미있는 콘텐츠를 결합하여 
              AI 기초부터 고급 기술까지 효과적으로 가르치는 과정을 만들어냈습니다!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
            <Card className="text-center">
              <Brain className="h-12 w-12 lg:h-16 lg:w-16 text-primary-500 mx-auto mb-4" />
              <h3 className="text-xl lg:text-2xl font-semibold mb-2">AI 기초부터 시작</h3>
              <p className="text-gray-600 lg:text-lg">
                머신러닝, 딥러닝, 자연어 처리 등 AI의 핵심 개념을 쉽게 이해할 수 있습니다.
              </p>
            </Card>

            <Card className="text-center">
              <Play className="h-12 w-12 lg:h-16 lg:w-16 text-secondary-500 mx-auto mb-4" />
              <h3 className="text-xl lg:text-2xl font-semibold mb-2">실습 중심 학습</h3>
              <p className="text-gray-600 lg:text-lg">
                이론만이 아닌 실제 프로젝트를 통해 실무에서 바로 활용할 수 있는 스킬을 익힙니다.
              </p>
            </Card>

            <Card className="text-center">
              <Award className="h-12 w-12 lg:h-16 lg:w-16 text-primary-500 mx-auto mb-4" />
              <h3 className="text-xl lg:text-2xl font-semibold mb-2">인증서 발급</h3>
              <p className="text-gray-600 lg:text-lg">
                과정 완료 시 업계에서 인정받는 AI 자격증을 발급받아 경력에 도움을 드립니다.
              </p>
            </Card>

            <Card className="text-center md:col-span-2 lg:col-span-1">
              <Download className="h-12 w-12 lg:h-16 lg:w-16 text-secondary-500 mx-auto mb-4" />
              <h3 className="text-xl lg:text-2xl font-semibold mb-2">모바일 학습</h3>
              <p className="text-gray-600 lg:text-lg">
                언제 어디서나 모바일 앱으로 학습할 수 있으며, 오프라인 모드도 지원합니다.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 lg:gap-12 text-center">
            <div>
              <div className="text-4xl lg:text-6xl font-bold text-primary-500 mb-2">100만+</div>
              <div className="text-gray-600 lg:text-xl">활성 학습자</div>
            </div>
            <div>
              <div className="text-4xl lg:text-6xl font-bold text-secondary-500 mb-2">500+</div>
              <div className="text-gray-600 lg:text-xl">AI 과정</div>
            </div>
            <div>
              <div className="text-4xl lg:text-6xl font-bold text-primary-500 mb-2">95%</div>
              <div className="text-gray-600 lg:text-xl">만족도</div>
            </div>
            <div>
              <div className="text-4xl lg:text-6xl font-bold text-secondary-500 mb-2">24/7</div>
              <div className="text-gray-600 lg:text-xl">학습 지원</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-20 bg-secondary-500">
        <div className="w-full px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            언제 어디서나 학습하세요
          </h2>
          <p className="text-xl lg:text-2xl text-secondary-100 mb-8 max-w-4xl mx-auto">
            모바일 앱으로 언제 어디서나 AI를 학습할 수 있습니다. 
            오프라인 모드도 지원하여 인터넷이 없어도 학습을 계속할 수 있어요.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="outline" size="lg" className="bg-white text-secondary-600 hover:bg-gray-50 text-lg px-8 py-4 flex-shrink-0">
              <span className="flex items-center">
                <Download className="h-5 w-5 mr-2 flex-shrink-0" />
                Apple App Store에서 다운로드하기
              </span>
            </Button>
            <Button variant="outline" size="lg" className="bg-white text-secondary-600 hover:bg-gray-50 text-lg px-8 py-4 flex-shrink-0">
              <span className="flex items-center">
                <Download className="h-5 w-5 mr-2 flex-shrink-0" />
                Google Play에서 다운로드하기
              </span>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
