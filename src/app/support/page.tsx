import GetStartedSection from '@/components/GetStartedSection';

export default function SupportPage() {
  return (
    <>
      <div style={{ padding: '80px 24px', textAlign: 'center', backgroundColor: 'var(--color-neon)', color: 'var(--color-dark)', minHeight: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <h1 style={{ fontSize: '48px', fontFamily: 'var(--font-serif)' }}>MyDexBot Help & Support</h1>
      </div>
      <GetStartedSection />
    </>
  );
}
