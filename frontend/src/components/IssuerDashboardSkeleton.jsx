const pulse = { animation: 'vacciPulse 1.4s ease-in-out infinite' };

const bar = (w, h = 14, mt = 0) => ({
  ...pulse,
  background: '#1e293b',
  borderRadius: 6,
  width: w,
  height: h,
  marginTop: mt,
});

const card = {
  border: '1px solid #334155',
  borderRadius: 12,
  padding: '1.25rem',
};

export default function IssuerDashboardSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading issuer dashboard">
      <style>{`@keyframes vacciPulse{0%,100%{opacity:.4}50%{opacity:1}}`}</style>

      {/* Stats cards row */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ ...card, flex: '1 1 140px' }}>
            <div style={bar('50%', 12)} />
            <div style={bar('70%', 22, 10)} />
          </div>
        ))}
      </div>

      {/* Activity list */}
      <div style={card}>
        <div style={bar('35%', 14)} />
        {[0, 1, 2, 3].map((i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16 }}>
            <div style={bar('45%', 13)} />
            <div style={bar('25%', 13)} />
          </div>
        ))}
      </div>
    </div>
  );
}
