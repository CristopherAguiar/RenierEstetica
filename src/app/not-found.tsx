import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#0A0A0F',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{ position: 'absolute', top: '20%', left: '20%', width: '400px', height: '400px', background: '#8B5CF6', borderRadius: '50%', filter: 'blur(120px)', opacity: 0.08, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '20%', right: '20%', width: '300px', height: '300px', background: '#EC4899', borderRadius: '50%', filter: 'blur(100px)', opacity: 0.08, pointerEvents: 'none' }} />

      <div style={{ textAlign: 'center', position: 'relative', zIndex: 10 }}>
        <p style={{
          fontSize: '120px', fontWeight: '900', lineHeight: 1,
          background: 'linear-gradient(135deg, #8B5CF6, #EC4899, #F97316)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          marginBottom: '16px',
        }}>
          404
        </p>
        <h1 style={{ fontSize: '24px', fontWeight: '600', color: '#F8F8FF', marginBottom: '10px' }}>Página não encontrada</h1>
        <p style={{ color: '#8B8B9A', fontSize: '15px', marginBottom: '32px' }}>A página que você procura não existe ou foi movida.</p>
        <Link
          href="/dashboard"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
            borderRadius: '10px', padding: '12px 24px',
            color: '#fff', fontSize: '14px', fontWeight: '600',
            textDecoration: 'none',
          }}
        >
          Voltar ao Dashboard
        </Link>
      </div>
    </div>
  );
}
