export default function Home() {
  return (
    <main style={{ fontFamily: 'system-ui', padding: '2rem', maxWidth: 720 }}>
      <h1>School ERP API</h1>
      <p>Next.js backend is running. Use the React frontend on port 5173.</p>
      <ul>
        <li><code>/api/dashboard</code></li>
        <li><code>/api/applications</code></li>
        <li><code>/api/classes</code></li>
        <li><code>/api/students</code></li>
        <li><code>/api/promotions</code></li>
        <li><code>/api/transfers</code></li>
        <li><code>/api/withdrawals</code></li>
        <li><code>/api/alumni</code></li>
      </ul>
    </main>
  );
}
