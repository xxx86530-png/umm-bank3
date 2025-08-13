package.json { "name": "umm-bank", "version": "0.1.0", "private": true, "scripts": { "dev": "next dev", "build": "next build", "start": "next start" }, "dependencies": { "next": "14.2.5", "react": "18.2.0", "react-dom": "18.2.0" } }

next.config.js const nextConfig = { reactStrictMode: true, experimental: { appDir: true } }; module.exports = nextConfig;

tsconfig.json { "compilerOptions": { "target": "ES2022", "lib": ["dom", "es2022"], "jsx": "preserve", "module": "esnext", "moduleResolution": "bundler", "strict": true }, "include": ["/*.ts", "/*.tsx"] }

postcss.config.js module.exports = { plugins: { tailwindcss: {}, autoprefixer: {} } };

tailwind.config.js module.exports = { content: ["./app/**/*.{ts,tsx}"], theme: { extend: {} }, darkMode: "class", plugins: [] };

app/layout.tsx export const metadata = { title: "UMM Bank", description: "언어와 매체 데모" }; export default function RootLayout({ children }: { children: React.ReactNode }) { return ( <body style={{ fontFamily: "sans-serif", margin: 0 }}>{children} ); }

app/page.tsx export default function Home() { return ( <main style={{ maxWidth: 720, margin: "40px auto", padding: 16 }}> <h1 style={{ fontSize: 24, fontWeight: 700 }}>언어와 매체 문제은행 데모 <p style={{ marginTop: 12 }}>지금은 홈 화면만 있는 상태입니다. 배포 후 데모를 추가할게요.

); }
app/globals.css
