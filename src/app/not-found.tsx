import GetStartedSection from '@/components/GetStartedSection';

export default function NotFound() {
  return (
    <>
      <div style={{ padding: '80px 24px', textAlign: 'center', backgroundColor: 'var(--color-black)', color: 'var(--color-white)', minHeight: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <h1 style={{ fontSize: '48px', fontFamily: 'var(--font-serif)', marginBottom: '16px' }}>Feature Coming Soon</h1>
        <p style={{ fontSize: '18px', color: '#a3a3a3' }}>We are currently migrating this section to the new MyDexBot platform.</p>
      </div>
      <GetStartedSection />
    </>
  );
}
