# 유니티 손해사정법인 – 웹사이트 (Vite + React + Tailwind)

## 빠른 시작 (로컬)
```bash
npm install
npm run dev
# http://localhost:5173
```

## 무료 배포 – Vercel (Google 계정 사용)
1. https://vercel.com/signup 에서 **Continue with Google** 로 로그인
2. 상단 **Add New → Project** → **Import Git Repository**
3. GitHub에 이 폴더를 새 레포로 업로드한 뒤 선택  
   - 레포 이름 예: `unity-claim-site`
4. 빌드 설정
   - Framework: **Vite** (자동 인식)
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. **Deploy** 클릭 → `https://<project>.vercel.app` URL 발급

> GitHub 연동이 번거로우면 Vercel CLI도 가능합니다.
```bash
# Node 18+ 권장
npm i -g vercel
vercel login   # Google로 로그인
vercel         # 처음 1회 프로젝트 생성
vercel --prod  # 본 배포
```

## 무료 배포 – Netlify (대안: 드래그&드롭 가능)
1. https://app.netlify.com 로그인 (Google 가능)
2. **Add new site → Import an existing project**
3. GitHub 레포 선택 → Build command `npm run build`, Publish directory `dist`
or
- **Deploy manually**에서 `npm run build` 후 `dist` 폴더를 드래그&드롭 (Netlify Drop)

## 프로젝트 구조
- `src/App.jsx` : 메인 페이지 (명함 톤, 주소/연락처/카카오채널 반영)
- `src/main.jsx` : 엔트리
- `tailwind.config.js` : Tailwind 설정
- `vercel.json` : Vercel 배포 설정
- `index.html` : HTML 템플릿

## 환경정보
- React 18, Vite 5, Tailwind 3, lucide-react, framer-motion
