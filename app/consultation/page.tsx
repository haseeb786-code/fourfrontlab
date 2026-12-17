import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import InquiryForm from '@/components/InquiryForm'

export const metadata = {
  title: 'Free 15-minute consultation',
  description: 'Request a short call with Four Front Lab to discuss your project, budget and next steps.',
  alternates: { canonical: 'https://fourfrontlab.tech/consultation' },
}

export default function Consultation() {
  return <>
    <Navbar />
    <main className="mx-auto max-w-6xl px-5 sm:px-10 pt-32 pb-24 grid lg:grid-cols-[2fr_3fr] gap-10">
      <div>
        <p className="guide-label">15 minutes · Free</p>
        <h1 className="font-editorial text-5xl sm:text-6xl tracking-tight">Talk to the team building your project.</h1>
        <p className="mt-6 leading-relaxed">Bring a question, an idea or a link to your site. We’ll talk through your goal, what it might cost and where to start.</p>
        <p className="mt-5 leading-relaxed">Choose your preferred local time. We aim to email you within one business day to confirm the call or suggest an alternative.</p>
        <a className="mt-6 block underline underline-offset-4" href="https://wa.me/923444741603">Prefer WhatsApp?</a>
      </div>
      <section className="min-w-0 p-5 sm:p-10 rounded-3xl bg-[#101419] text-white">
        <h2 className="font-editorial text-3xl mb-7">Request a call</h2>
        <InquiryForm initialService="Free 15-minute consultation" />
      </section>
    </main>
    <Footer />
  </>
}
