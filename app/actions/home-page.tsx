import { css } from 'remix/component'

import { Document } from './document.tsx'

export function HomePage() {
  return () => (
    <Document title="Certificate Verification System">
      <main
        mix={css({
          '& *, & *::before, & *::after': { boxSizing: 'border-box' },
          minHeight: '100vh',
          background: '#f4f7fb',
          color: '#1d2b4f',
          fontFamily: "Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        })}
      >
        <div
          mix={css({
            width: '100%',
            maxWidth: '1120px',
            margin: '0 auto',
            padding: '48px 24px 64px',
          })}
        >
          <header mix={css({ borderBottom: '1px solid #cfd9e8', paddingBottom: '24px', marginBottom: '32px' })}>
            <p mix={css({ margin: '0 0 8px', color: '#3478c9', fontWeight: 700 })}>Project Three</p>
            <h1 mix={css({ margin: 0, fontSize: '38px', lineHeight: 1.15 })}>
              Blockchain-Based Academic Certificate Verification
            </h1>
            <p mix={css({ maxWidth: '760px', margin: '16px 0 0', fontSize: '18px', lineHeight: 1.7, color: '#44526f' })}>
              A beginner project that teaches how a school can register a certificate and later check whether a submitted document is unchanged.
            </p>
          </header>

          <section aria-label="Project overview" mix={css({ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '20px', '@media (max-width: 760px)': { gridTemplateColumns: '1fr' } })}>
            {[
              ['Register', 'Store a certificate ID, SHA-256 document hash and fictional student reference.'],
              ['Verify', 'Compare a submitted hash with the immutable registered record.'],
              ['Protect', 'Reject duplicate IDs and restrict registration to the administrator.'],
            ].map(([title, text]) => (
              <article key={title} mix={css({ background: '#fff', border: '1px solid #dfe7f1', borderRadius: '14px', padding: '24px', boxShadow: '0 8px 24px rgba(29, 43, 79, 0.06)' })}>
                <h2 mix={css({ margin: '0 0 8px', fontSize: '20px', color: '#3478c9' })}>{title}</h2>
                <p mix={css({ margin: 0, lineHeight: 1.65 })}>{text}</p>
              </article>
            ))}
          </section>

          <section mix={css({ marginTop: '32px', background: '#1e2b4d', color: '#fff', borderRadius: '14px', padding: '24px' })}>
            <h2 mix={css({ margin: '0 0 16px' })}>Smart contract</h2>
            <code mix={css({ display: 'block', overflowX: 'auto', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', lineHeight: 1.7 })}>
              contracts/CertificateVerification.sol
            </code>
          </section>

          <section mix={css({ marginTop: '32px' })}>
            <h2>Verification test cases</h2>
            <div mix={css({ overflowX: 'auto' })}>
              <table mix={css({ width: '100%', borderCollapse: 'collapse', background: '#fff', '& th, & td': { border: '1px solid #dfe7f1', padding: '12px', textAlign: 'left' }, '& th': { background: '#1e2b4d', color: '#fff' } })}>
                <thead>
                  <tr><th>Test</th><th>Expected result</th></tr>
                </thead>
                <tbody>
                  <tr><td>Register a certificate</td><td>Event emitted and record stored</td></tr>
                  <tr><td>Verify the correct hash</td><td>true</td></tr>
                  <tr><td>Verify a modified hash</td><td>false</td></tr>
                  <tr><td>Register the same ID twice</td><td>Transaction reverted</td></tr>
                  <tr><td>Verify an unknown ID</td><td>false</td></tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </Document>
  )
}
