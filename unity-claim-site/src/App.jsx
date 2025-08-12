import { useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Phone, Mail, MapPin, ChevronRight, FileText, Building2, Clock, Handshake, CheckCircle2, ArrowRight } from "lucide-react";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Brand Colors (from business card)
  const BRAND_NAVY = "#0F274A";
  const BRAND_GOLD = "#C89B00";

  const features = [
    { icon: <ShieldCheck className="w-6 h-6" />, title: "전문 손해사정", desc: "산재·배상·상해·질병 등 복잡한 분쟁을 근거 중심으로 해결합니다." },
    { icon: <FileText className="w-6 h-6" />, title: "증거·의무기록 분석", desc: "의무기록·영상자료·검사결과를 체계적으로 정리해 설득력 있는 보고서를 만듭니다." },
    { icon: <Handshake className="w-6 h-6" />, title: "보험사 대응", desc: "이의신청·민원·소송지원까지 상황에 맞춘 전략으로 함께합니다." },
  ];

  const services = [
    { title: "산재/업무상재해", points: ["장해·일실수익 평가", "산재 불승인 이의신청", "직업병/암 인과관계 자문"] },
    { title: "배상책임/일배책", points: ["누수·화재·사고 손해평가", "임시거주비 검토", "과실비율·감가상각 산정"] },
    { title: "상해·질병보험", points: ["진단비·수술비 분쟁", "후유장해 평가", "의무기록 정리 및 의견서"] },
    { title: "자동차보험", points: ["휴업손해·개호비 산정", "정비·부품 쟁점 자문", "형사합의 컨설팅"] },
  ];

  const steps = [
    { num: 1, title: "초기 상담", desc: "사건 개요·증빙 수집 범위 확인(전화/카카오/방문)." },
    { num: 2, title: "자료 분석", desc: "의무기록·감정서·약관·판례 기반 리스크 진단." },
    { num: 3, title: "전략 수립", desc: "청구·이의·민원·소송대응 중 최적 경로 제시." },
    { num: 4, title: "실행/피드백", desc: "문서화·협상·결과 공유 및 사후관리." },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-900">
      {/* Top Bar */}
      <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl text-white grid place-items-center shadow-sm" style={{ backgroundColor: BRAND_NAVY }}>
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-lg font-semibold tracking-tight">유니티 손해사정법인</div>
                <div className="text-xs" style={{ color: BRAND_NAVY }}>UNITY CLAIMADJUSTMENT</div>
              </div>
            </div>

            <nav className="hidden md:flex items-center gap-6 text-sm">
              <button onClick={() => scrollTo('services')} className="hover:text-slate-600">서비스</button>
              <button onClick={() => scrollTo('process')} className="hover:text-slate-600">진행절차</button>
              <button onClick={() => scrollTo('cases')} className="hover:text-slate-600">사례</button>
              <button onClick={() => scrollTo('about')} className="hover:text-slate-600">회사소개</button>
              <button onClick={() => scrollTo('contact')} className="hover:text-slate-600">문의</button>
              <a href="#map" className="hover:text-slate-600">오시는길</a>
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <a href="tel:010-9874-0906" className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-white text-sm shadow-sm hover:opacity-90" style={{ backgroundColor: BRAND_NAVY }}>
                <Phone className="w-4 h-4" /> 010-9874-0906
              </a>
              <a href="https://pf.kakao.com/_comp1004" className="hidden lg:inline text-sm" style={{ color: BRAND_NAVY }}>카카오채널 @comp1004</a>
            </div>

            <button className="md:hidden p-2" onClick={() => setMenuOpen((v) => !v)}>
              <div className="w-6 h-0.5" style={{ backgroundColor: BRAND_NAVY }} />
              <div className="w-6 h-0.5" style={{ backgroundColor: BRAND_NAVY }} />
              <div className="w-6 h-0.5" style={{ backgroundColor: BRAND_NAVY }} />
            </button>
          </div>

          {menuOpen && (
            <div className="md:hidden pb-3">
              <div className="grid gap-2 text-sm">
                {[
                  { id: 'services', label: '서비스' },
                  { id: 'process', label: '진행절차' },
                  { id: 'cases', label: '사례' },
                  { id: 'about', label: '회사소개' },
                  { id: 'contact', label: '문의' },
                ].map((i) => (
                  <button key={i.id} onClick={() => { scrollTo(i.id); setMenuOpen(false); }} className="text-left py-2">
                    {i.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-20" style={{background:"radial-gradient(600px 300px at 10% 10%, rgba(15,23,42,0.15), transparent), radial-gradient(400px 200px at 90% 30%, rgba(15,23,42,0.12), transparent)"}}/>
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.6}}>
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight" style={{color: BRAND_NAVY}}>
                근거로 말하는 손해사정,
                <br className="hidden md:block" />
                결과로 증명합니다.
              </h1>
              <p className="mt-5 text-base md:text-lg text-slate-600 leading-relaxed">
                의무기록·판례·약관을 교차검증해 정당한 보상을 이끌어냅니다.
                산재, 일배책, 상해·질병보험, 자동차보험까지 — 초기 상담은 무료입니다.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a href="#contact" className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-white text-sm md:text-base shadow hover:opacity-90" style={{backgroundColor: BRAND_NAVY}}>
                  상담 요청하기 <ArrowRight className="w-4 h-4" />
                </a>
                <button onClick={() => scrollTo('services')} className="inline-flex items-center gap-2 rounded-full px-5 py-3 border text-slate-700 text-sm md:text-base hover:bg-slate-50" style={{borderColor: BRAND_NAVY}}>
                  서비스 보기 <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="mt-6 flex items-center gap-4 text-sm text-slate-500">
                <div className="flex items-center gap-2"><Clock className="w-4 h-4"/>평일 09:00~18:00</div>
                <div className="flex items-center gap-2"><Building2 className="w-4 h-4"/>서울특별시 강서구 양천로 51길 5-7, 2층</div>
              </div>
            </motion.div>

            <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.8}}>
              <div className="relative bg-white rounded-2xl shadow-lg p-6 md:p-8">
                <div className="grid md:grid-cols-3 gap-4">
                  {features.map((f, idx) => (
                    <div key={idx} className="flex md:block items-center md:items-start gap-3 p-3 rounded-xl border">
                      <div className="w-10 h-10 rounded-xl grid place-items-center" style={{backgroundColor: "#F6F7FA"}}>{f.icon}</div>
                      <div>
                        <div className="font-semibold" style={{color: BRAND_NAVY}}>{f.title}</div>
                        <div className="text-sm text-slate-600 mt-1 leading-relaxed">{f.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-16 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold" style={{color: BRAND_NAVY}}>주요 서비스</h2>
          <p className="mt-2 text-slate-600">분쟁의 본질을 파악해, 숫자와 근거로 해결합니다.</p>
          <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((s, idx) => (
              <div key={idx} className="rounded-2xl border p-6 shadow-sm bg-gradient-to-b from-white to-slate-50">
                <div className="text-lg font-semibold mb-2" style={{color: BRAND_NAVY}}>{s.title}</div>
                <ul className="space-y-2 text-sm text-slate-600">
                  {s.points.map((p, i) => (
                    <li key={i} className="flex gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5"/>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="py-16 md:py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold" style={{color: BRAND_NAVY}}>진행 절차</h2>
          <p className="mt-2 text-slate-600">명확한 단계, 예측 가능한 결과.</p>
          <div className="mt-8 grid md:grid-cols-4 gap-5">
            {steps.map((st) => (
              <div key={st.num} className="rounded-2xl border p-6 bg-white shadow-sm">
                <div className="w-9 h-9 rounded-full text-white grid place-items-center font-semibold" style={{backgroundColor: BRAND_NAVY}}>{st.num}</div>
                <div className="mt-3 font-semibold">{st.title}</div>
                <div className="mt-1 text-sm text-slate-600 leading-relaxed">{st.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cases */}
      <section id="cases" className="py-16 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold" style={{color: BRAND_NAVY}}>분쟁 해결 사례</h2>
          <p className="mt-2 text-slate-600">실제 사건을 기반으로 핵심 쟁점과 해결 포인트를 요약합니다. (대표 사례 3건 예시)</p>
          <div className="mt-8 grid md:grid-cols-3 gap-5">
            {[1,2,3].map((n) => (
              <div key={n} className="rounded-2xl border p-6 shadow-sm bg-gradient-to-b from-white to-slate-50">
                <div className="text-sm text-slate-500">Case 0{n}</div>
                <div className="mt-1 font-semibold">사례 제목 (예: 산재 불승인 → 이의 인용)</div>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  <li className="flex gap-2"><ChevronRight className="w-4 h-4"/>쟁점: 업무상 인과관계</li>
                  <li className="flex gap-2"><ChevronRight className="w-4 h-4"/>핵심 근거: 의무기록·역학자료</li>
                  <li className="flex gap-2"><ChevronRight className="w-4 h-4"/>결과: 승인/추가 지급</li>
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-16 md:py-20 bg-slate-50">
        <div className="max-w-6xl mx_auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold" style={{color: BRAND_NAVY}}>회사 소개</h2>
          <div className="mt-6 grid md:grid-cols-2 gap-8 items-start">
            <div className="rounded-2xl border p-6 bg-white shadow-sm">
              <div className="font-semibold">미션</div>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                근거와 논리로 정당한 보상을 실현합니다. 의학·법률·보험 약관을 교차검증하는 손해사정 전문팀이 사건 초기부터 종결까지 함께합니다.
              </p>
              <div className="mt-6 font-semibold">대표</div>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">정지훈 대표이사</p>
              <div className="mt-6 font-semibold">연락처</div>
              <ul className="mt-2 space-y-2 text-sm text-slate-600">
                <li className="flex items-center gap-2"><Phone className="w-4 h-4"/>010-9874-0906</li>
                <li className="flex items-center gap-2"><Mail className="w-4 h-4"/>unitysonsa@daum.net</li>
                <li className="flex items-center gap-2"><MapPin className="w-4 h-4"/>서울특별시 강서구 양천로 51길 5-7, 2층</li>
              </ul>
            </div>
            <div className="rounded-2xl border p-6 bg-white shadow-sm">
              <div className="font-semibold">강점</div>
              <ul className="mt-2 space-y-2 text-sm text-slate-600">
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5"/>의무기록·의학논문·판례 기반의 심층 분석</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5"/>명확한 수임·성과 커뮤니케이션</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5"/>문서 품질(보고서/의견서/이의신청서) 표준화</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold" style={{ color: BRAND_NAVY }}>상담/문의</h2>
          <p className="mt-2 text-slate-600">간단히 남겨주시면 빠르게 연락드리겠습니다.</p>

          <div className="mt-8 grid md:grid-cols-2 gap-8">
            <form className="rounded-2xl border p-6 shadow-sm bg-gradient-to-b from-white to-slate-50">
              <div className="grid grid-cols-1 gap-4">
                <label className="text-sm">이름
                  <input className="mt-1 w-full rounded-xl border p-3" placeholder="이름을 입력하세요" />
                </label>
                <label className="text-sm">연락처
                  <input className="mt-1 w-full rounded-xl border p-3" placeholder="휴대폰 또는 이메일" />
                </label>
                <label className="text-sm">문의 내용
                  <textarea className="mt-1 w-full rounded-xl border p-3 h-28" placeholder="사건 개요를 간략히 적어주세요" />
                </label>
                <button type="button" className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-white text-sm shadow hover:opacity-90" style={{ backgroundColor: BRAND_NAVY }}>
                  문의 보내기 <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-xs text-slate-500">※ 전송 기능은 데모입니다. 실제 연결(이메일/구글폼/카카오채널)은 배포 시 연동해 드립니다.</p>
              </div>
            </form>

            <div className="rounded-2xl border p-6 shadow-sm">
              <div className="font-semibold">바로 연락하기</div>
              <div className="mt-3 grid gap-2 text-sm">
                <a href="tel:010-9874-0906" className="inline-flex items-center gap-2 underline"><Phone className="w-4 h-4"/>전화 010-9874-0906</a>
                <a href="mailto:unitysonsa@daum.net" className="inline-flex items-center gap-2 underline"><Mail className="w-4 h-4"/>메일 unitysonsa@daum.net</a>
                <a href="https://pf.kakao.com/_comp1004" className="inline-flex items-center gap-2 underline"><Building2 className="w-4 h-4"/>카카오채널 @comp1004</a>
              </div>
              <div id="map" className="mt-6">
                <div className="text-sm text-slate-600 mb-2">오시는 길</div>
                <div className="aspect-[16/9] w-full rounded-xl overflow-hidden border">
                  <iframe
                    title="map"
                    src="https://www.google.com/maps?q=%EC%84%9C%EC%9A%B8%20%EA%B0%95%EC%84%9C%EA%B5%AC%20%EC%96%91%EC%B2%9C%EB%A1%9C%2051%EA%B8%B8%205-7%2C%202%EC%B8%B5&output=embed"
                    className="w-full h-full border-0"
                    loading="lazy"
                  />
                </div>
                <p className="mt-2 text-xs text-slate-500">정확한 주소로 업데이트 완료</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-10 border-t bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 py-10">
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div>
              <div className="font-semibold">유니티 손해사정법인</div>
              <div className="text-sm text-slate-600">대표 정지훈 | 사업자/등록정보 기재 가능</div>
              <div className="text-sm text-slate-600">T. 02-2088-8392  F. 0504-078-0906</div>
              <div className="text-sm text-slate-600">M. 010-9874-0906 | E. unitysonsa@daum.net</div>
              <div className="text-sm text-slate-600">ADD. 서울특별시 강서구 양천로 51길 5-7, 2층</div>
              <div className="text-xs text-slate-400 mt-2">© {new Date().getFullYear()} Unity Loss Assessment Corporation. All rights reserved.</div>
            </div>
            <div className="flex gap-3 md:justify-end">
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-white text-sm shadow hover:opacity-90" style={{ backgroundColor: BRAND_NAVY }}>상담 요청</a>
              <a href="#services" className="inline-flex items-center gap-2 rounded-full px-4 py-2 border text-sm hover:bg-white" style={{ borderColor: BRAND_NAVY }}>서비스</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
