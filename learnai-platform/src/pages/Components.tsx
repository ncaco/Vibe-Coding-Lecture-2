import React from 'react';
import { Button, Link, Card } from '../components/ui';
import { Navbar, Footer } from '../components/layout';
import { ArrowLeft, Code, Palette, Type, Layout } from 'lucide-react';

const Components: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Introduction */}
        <div className="mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            LearnAI 디자인 시스템
          </h2>
          <p className="text-lg lg:text-xl text-gray-600 max-w-4xl">
            크롤링된 LearnAI 플랫폼의 디자인 메타데이터를 기반으로 제작된 
            재사용 가능한 UI 컴포넌트들을 확인해보세요.
          </p>
        </div>

        {/* Color Palette */}
        <section className="mb-12">
          <div className="flex items-center mb-6">
            <Palette className="h-6 w-6 text-primary-500 mr-3" />
            <h3 className="text-2xl lg:text-3xl font-semibold text-gray-900">색상 팔레트</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
            <Card className="p-6">
              <h4 className="text-lg lg:text-xl font-semibold mb-4">Primary Colors</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 lg:w-10 lg:h-10 bg-primary-500 rounded"></div>
                  <span className="text-sm lg:text-base text-gray-600">Primary 500</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 lg:w-10 lg:h-10 bg-primary-400 rounded"></div>
                  <span className="text-sm lg:text-base text-gray-600">Primary 400</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 lg:w-10 lg:h-10 bg-primary-600 rounded"></div>
                  <span className="text-sm lg:text-base text-gray-600">Primary 600</span>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h4 className="text-lg lg:text-xl font-semibold mb-4">Secondary Colors</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 lg:w-10 lg:h-10 bg-secondary-500 rounded"></div>
                  <span className="text-sm lg:text-base text-gray-600">Secondary 500</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 lg:w-10 lg:h-10 bg-secondary-400 rounded"></div>
                  <span className="text-sm lg:text-base text-gray-600">Secondary 400</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 lg:w-10 lg:h-10 bg-secondary-600 rounded"></div>
                  <span className="text-sm lg:text-base text-gray-600">Secondary 600</span>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h4 className="text-lg lg:text-xl font-semibold mb-4">Neutral Colors</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 lg:w-10 lg:h-10 bg-gray-900 rounded"></div>
                  <span className="text-sm lg:text-base text-gray-600">Gray 900</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 lg:w-10 lg:h-10 bg-gray-600 rounded"></div>
                  <span className="text-sm lg:text-base text-gray-600">Gray 600</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 lg:w-10 lg:h-10 bg-gray-100 rounded"></div>
                  <span className="text-sm lg:text-base text-gray-600">Gray 100</span>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h4 className="text-lg lg:text-xl font-semibold mb-4">Accent Colors</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 lg:w-10 lg:h-10 bg-blue-500 rounded"></div>
                  <span className="text-sm lg:text-base text-gray-600">Blue 500</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 lg:w-10 lg:h-10 bg-yellow-500 rounded"></div>
                  <span className="text-sm lg:text-base text-gray-600">Yellow 500</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 lg:w-10 lg:h-10 bg-purple-500 rounded"></div>
                  <span className="text-sm lg:text-base text-gray-600">Purple 500</span>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Typography */}
        <section className="mb-12">
          <div className="flex items-center mb-6">
            <Type className="h-6 w-6 text-secondary-500 mr-3" />
            <h3 className="text-2xl lg:text-3xl font-semibold text-gray-900">타이포그래피</h3>
          </div>
          <Card className="p-6">
            <div className="space-y-4 lg:space-y-6">
              <div>
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-2">Heading 1 (4xl-5xl)</h1>
                <p className="text-sm lg:text-base text-gray-500">font-size: 2.25rem-3rem, font-weight: 700</p>
              </div>
              <div>
                <h2 className="text-3xl lg:text-4xl font-semibold text-gray-900 mb-2">Heading 2 (3xl-4xl)</h2>
                <p className="text-sm lg:text-base text-gray-500">font-size: 1.875rem-2.25rem, font-weight: 600</p>
              </div>
              <div>
                <h3 className="text-2xl lg:text-3xl font-semibold text-gray-900 mb-2">Heading 3 (2xl-3xl)</h3>
                <p className="text-sm lg:text-base text-gray-500">font-size: 1.5rem-1.875rem, font-weight: 600</p>
              </div>
              <div>
                <p className="text-lg lg:text-xl text-gray-600 mb-2">Body Large (lg-xl)</p>
                <p className="text-sm lg:text-base text-gray-500">font-size: 1.125rem-1.25rem, font-weight: 400</p>
              </div>
              <div>
                <p className="text-base lg:text-lg text-gray-600 mb-2">Body Regular (base-lg)</p>
                <p className="text-sm lg:text-base text-gray-500">font-size: 1rem-1.125rem, font-weight: 400</p>
              </div>
            </div>
          </Card>
        </section>

        {/* Buttons */}
        <section className="mb-12">
          <div className="flex items-center mb-6">
            <Code className="h-6 w-6 text-primary-500 mr-3" />
            <h3 className="text-2xl lg:text-3xl font-semibold text-gray-900">버튼 컴포넌트</h3>
          </div>
          <Card className="p-6">
            <div className="space-y-6 lg:space-y-8">
              <div>
                <h4 className="text-lg lg:text-xl font-semibold mb-4">기본 버튼</h4>
                <div className="flex flex-wrap gap-4 lg:gap-6">
                  <Button>기본 버튼</Button>
                  <Button variant="secondary">Secondary 버튼</Button>
                  <Button variant="outline">Outline 버튼</Button>
                </div>
              </div>
              
              <div>
                <h4 className="text-lg lg:text-xl font-semibold mb-4">크기별 버튼</h4>
                <div className="flex flex-wrap items-center gap-4 lg:gap-6">
                  <Button size="sm">Small</Button>
                  <Button size="md">Medium</Button>
                  <Button size="lg">Large</Button>
                </div>
              </div>

              <div>
                <h4 className="text-lg lg:text-xl font-semibold mb-4">비활성화 상태</h4>
                <div className="flex flex-wrap gap-4 lg:gap-6">
                  <Button disabled>비활성화</Button>
                  <Button variant="secondary" disabled>Secondary 비활성화</Button>
                </div>
              </div>

              <div>
                <h4 className="text-lg lg:text-xl font-semibold mb-4">아이콘 버튼</h4>
                <div className="flex flex-wrap items-center gap-4 lg:gap-6">
                  <Button size="lg" className="flex items-center">
                    <span className="flex items-center">
                      시작하기
                      <ArrowLeft className="h-5 w-5 ml-2" />
                    </span>
                  </Button>
                  <Button variant="secondary" size="lg" className="flex items-center">
                    <span className="flex items-center">
                      <Code className="h-5 w-5 mr-2" />
                      코드 보기
                    </span>
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* Cards */}
        <section className="mb-12">
          <div className="flex items-center mb-6">
            <Layout className="h-6 w-6 text-secondary-500 mr-3" />
            <h3 className="text-2xl lg:text-3xl font-semibold text-gray-900">카드 컴포넌트</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
            <Card className="p-6">
              <h4 className="text-lg lg:text-xl font-semibold mb-2">기본 카드</h4>
              <p className="text-gray-600 lg:text-lg mb-4">
                기본적인 카드 컴포넌트입니다. 내용을 담을 수 있습니다.
              </p>
              <Button size="sm">자세히 보기</Button>
            </Card>

            <Card className="p-6 bg-primary-50 border-primary-200">
              <h4 className="text-lg lg:text-xl font-semibold mb-2 text-primary-900">Primary 카드</h4>
              <p className="text-primary-700 lg:text-lg mb-4">
                Primary 색상을 사용한 카드입니다.
              </p>
              <Button variant="secondary" size="sm">확인하기</Button>
            </Card>

            <Card className="p-6 bg-secondary-50 border-secondary-200">
              <h4 className="text-lg lg:text-xl font-semibold mb-2 text-secondary-900">Secondary 카드</h4>
              <p className="text-secondary-700 lg:text-lg mb-4">
                Secondary 색상을 사용한 카드입니다.
              </p>
              <Button size="sm">시작하기</Button>
            </Card>

            <Card className="p-6 bg-blue-50 border-blue-200">
              <h4 className="text-lg lg:text-xl font-semibold mb-2 text-blue-900">Blue 카드</h4>
              <p className="text-blue-700 lg:text-lg mb-4">
                Blue 색상을 사용한 카드입니다.
              </p>
              <Button size="sm" className="bg-blue-500 hover:bg-blue-600">더 알아보기</Button>
            </Card>
          </div>
        </section>

        {/* Links */}
        <section className="mb-12">
          <div className="flex items-center mb-6">
            <Link className="h-6 w-6 text-primary-500 mr-3" />
            <h3 className="text-2xl lg:text-3xl font-semibold text-gray-900">링크 컴포넌트</h3>
          </div>
          <Card className="p-6">
            <div className="space-y-4 lg:space-y-6">
              <div>
                <h4 className="text-lg lg:text-xl font-semibold mb-4">기본 링크</h4>
                <div className="flex flex-wrap gap-4 lg:gap-6">
                  <Link href="/" className="text-primary-500 hover:text-primary-700">
                    홈으로 이동
                  </Link>
                  <Link href="/components" className="text-secondary-500 hover:text-secondary-700">
                    컴포넌트 페이지
                  </Link>
                  <Link href="#" className="text-gray-600 hover:text-gray-900">
                    외부 링크
                  </Link>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* Layout Components */}
        <section className="mb-12">
          <div className="flex items-center mb-6">
            <Layout className="h-6 w-6 text-primary-500 mr-3" />
            <h3 className="text-2xl lg:text-3xl font-semibold text-gray-900">레이아웃 컴포넌트</h3>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <Card className="p-6">
              <h4 className="text-lg lg:text-xl font-semibold mb-4">Navbar 컴포넌트</h4>
              <p className="text-gray-600 lg:text-lg mb-4">
                상단 네비게이션 바 컴포넌트입니다. 로고, 메뉴, CTA 버튼을 포함합니다.
              </p>
              <div className="bg-gray-100 p-4 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-primary-500 rounded"></div>
                    <span className="font-bold">LearnAI</span>
                  </div>
                  <div className="flex space-x-4 text-sm">
                    <span className="text-gray-600">홈</span>
                    <span className="text-gray-600">컴포넌트</span>
                    <span className="text-gray-600">코스</span>
                  </div>
                  <div className="flex space-x-2">
                    <div className="w-16 h-8 bg-gray-300 rounded"></div>
                    <div className="w-16 h-8 bg-primary-500 rounded"></div>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h4 className="text-lg lg:text-xl font-semibold mb-4">Hero 컴포넌트</h4>
              <p className="text-gray-600 lg:text-lg mb-4">
                메인 히어로 섹션 컴포넌트입니다. 제목, 부제목, CTA 버튼을 포함합니다.
              </p>
              <div className="bg-gradient-to-br from-primary-50 to-secondary-50 p-4 rounded-lg">
                <div className="text-center">
                  <h3 className="text-lg font-bold mb-2">세계 최고의 AI 학습 플랫폼</h3>
                  <p className="text-sm text-gray-600 mb-4">LearnAI와 함께하는 학습은 재미있을 뿐 아니라...</p>
                  <div className="flex justify-center space-x-2">
                    <div className="w-20 h-8 bg-primary-500 rounded"></div>
                    <div className="w-32 h-8 bg-secondary-500 rounded"></div>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h4 className="text-lg lg:text-xl font-semibold mb-4">Footer 컴포넌트</h4>
              <p className="text-gray-600 lg:text-lg mb-4">
                하단 푸터 컴포넌트입니다. 회사 정보, 링크, 소셜 미디어를 포함합니다.
              </p>
              <div className="bg-gray-900 text-white p-4 rounded-lg">
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="w-4 h-4 bg-primary-500 rounded"></div>
                      <span className="font-bold">LearnAI</span>
                    </div>
                    <p className="text-gray-400">세계 최고의 AI 학습 플랫폼...</p>
                  </div>
                  <div>
                    <h5 className="font-semibold mb-2">제품</h5>
                    <ul className="text-gray-400 space-y-1">
                      <li>컴포넌트 라이브러리</li>
                      <li>AI 코스</li>
                    </ul>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h4 className="text-lg lg:text-xl font-semibold mb-4">섹션 컴포넌트</h4>
              <p className="text-gray-600 lg:text-lg mb-4">
                콘텐츠 섹션 컴포넌트입니다. 제목, 설명, 그리드 레이아웃을 포함합니다.
              </p>
              <div className="bg-white border p-4 rounded-lg">
                <h3 className="text-lg font-semibold mb-2">과학에 기반한 학습</h3>
                <p className="text-sm text-gray-600 mb-4">LearnAI는 연구를 통해 입증된 교수법과...</p>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-gray-100 p-2 rounded text-xs">AI 기초부터 시작</div>
                  <div className="bg-gray-100 p-2 rounded text-xs">실습 중심 학습</div>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Design Metadata Info */}
        <section className="mb-12">
          <Card className="p-6 bg-gray-50">
            <h3 className="text-xl lg:text-2xl font-semibold text-gray-900 mb-4">
              디자인 메타데이터 정보
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 text-sm lg:text-base">
              <div>
                <h4 className="font-semibold mb-2">크롤링된 정보:</h4>
                <ul className="space-y-1 text-gray-600">
                  <li>• 색상 팔레트 (Primary, Secondary, Background, Text, Accent)</li>
                  <li>• 타이포그래피 (폰트, 크기, 굵기)</li>
                  <li>• 레이아웃 섹션 정보</li>
                  <li>• 버튼, 링크, 이미지 정보</li>
                  <li>• 접근성 정보</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">사용된 기술:</h4>
                <ul className="space-y-1 text-gray-600">
                  <li>• React + TypeScript</li>
                  <li>• Tailwind CSS</li>
                  <li>• React Router</li>
                  <li>• Lucide React Icons</li>
                  <li>• Vite</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">반응형 디자인:</h4>
                <ul className="space-y-1 text-gray-600">
                  <li>• 모바일 우선 접근법</li>
                  <li>• 넓은 화면 최적화</li>
                  <li>• 유연한 그리드 시스템</li>
                  <li>• 적응형 타이포그래피</li>
                  <li>• 터치 친화적 인터페이스</li>
                </ul>
              </div>
            </div>
          </Card>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default Components;
