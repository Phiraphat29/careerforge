import type { Metadata } from 'next';
import NavBar from './components/NavBar';

export const metadata: Metadata = {
  title: 'Onboarding - CareerForge',
  description: 'กรอกข้อมูลเรซูเม่และทักษะของคุณ เพื่อเริ่มต้นฝึกซ้อมสัมภาษณ์งานกับ AI',
};

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 selection:bg-blue-100 selection:text-blue-900 relative">
      <NavBar />
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Subtle Tech Dot Pattern */}
        <div 
          className="pointer-events-none absolute inset-0 opacity-25 -z-20"
          style={{
            backgroundImage: "radial-gradient(#94a3b8 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Ambient Gradient Glow Accents */}
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-175 h-87.5 bg-linear-to-b from-blue-200/50 via-indigo-100/30 to-transparent blur-3xl -z-10" />
        <div className="pointer-events-none absolute top-1/3 -left-40 w-96 h-96 bg-blue-300/15 rounded-full blur-3xl -z-10" />
        <div className="pointer-events-none absolute bottom-10 -right-40 w-96 h-96 bg-indigo-300/15 rounded-full blur-3xl -z-10" />

        {children}
      </main>
    </div>
  );
}
