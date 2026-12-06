import Link from 'next/link'

export const metadata = { title: 'Terms & refund policy', description: 'Terms of purchase and refund policy for EDUSIGHT online assessments and books.' }

export default function Terms() {
  return (
    <section className="section" style={{ paddingTop: 56 }}>
      <div className="narrow">
        <h1 style={{ fontSize: 'clamp(2.2rem,5vw,3.4rem)' }}>Terms &amp; refund policy</h1>
        <p className="muted">Last updated: December 2026</p>

        <h2>Who we are</h2>
        <p>
          This website is operated by EduSight Project Management Services, Dubai, United Arab Emirates (&ldquo;EDUSIGHT&rdquo;, &ldquo;we&rdquo;).
          Questions about these terms or a purchase can be sent through our <Link href="/contact">contact page</Link>.
        </p>

        <h2>Payments</h2>
        <p>
          Prices are shown in UAE dirhams (AED). Payments are processed securely by Stripe; we never see or store your card details.
          You need an account on this website to buy, so that your tests, reports and downloads appear in your portal.
        </p>

        <h2>Online assessments</h2>
        <ul>
          <li>Your tests unlock in your portal as soon as payment is confirmed.</li>
          <li>For students under 18, a parent or guardian is asked to give consent before results are reviewed and shared.</li>
          <li>Reports are reviewed by our team and sent by email, normally within a few working days of the last test being completed.</li>
          <li>Results are guidance to support decisions about subjects, careers and universities. They are not a medical or clinical diagnosis.</li>
        </ul>

        <h2>Refunds</h2>
        <h3>Assessments</h3>
        <p>
          You can ask for a <strong>full refund within 7 days of purchase, as long as none of the tests has been started</strong>.
          Once any test has been started, the purchase cannot be refunded.
        </p>
        <h3>Books</h3>
        <p>
          eBooks are digital files and <strong>cannot be refunded once downloaded</strong>. If a file is faulty or cannot be opened, contact us and we will
          replace it or refund you. If a printed copy arrives damaged, or does not arrive, contact us and we will send a replacement or refund you.
        </p>
        <h3>How to ask for a refund</h3>
        <p>
          Contact us through the <Link href="/contact">contact page</Link> with the email address you used and the item you bought. Approved refunds are
          returned to the original card through Stripe; your bank may take 5–10 working days to show it.
        </p>

        <h2>Your data</h2>
        <p>
          How we collect and protect personal information, including test answers and reports, is explained in our{' '}
          <Link href="/p/privacy-policy">privacy policy</Link>.
        </p>

        <h2>Governing law</h2>
        <p>These terms are governed by the laws of the United Arab Emirates and the Emirate of Dubai.</p>
      </div>
    </section>
  )
}
