export default function Home() {
  const faqs = [
    {
      q: 'How accurate is the interaction database?',
      a: 'Our database is compiled from peer-reviewed research and updated regularly. It covers hundreds of common supplements and their known interactions.'
    },
    {
      q: 'Can I check prescription medications too?',
      a: 'The checker focuses on supplements. For prescription drug interactions, always consult your healthcare provider or pharmacist.'
    },
    {
      q: 'How many supplements can I check at once?',
      a: 'Subscribers can check unlimited supplement stacks. Enter as many as you take and get a full interaction report instantly.'
    }
  ]

  return (
    <main className="max-w-3xl mx-auto px-4 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-sm font-medium px-3 py-1 rounded-full mb-6">
          Health Safety Tool
        </span>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Check Your Supplement Stack for{' '}
          <span className="text-[#58a6ff]">Dangerous Interactions</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Input your daily supplements and get instant safety warnings. Protect yourself from harmful combinations before they harm you.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-12">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="bg-[#58a6ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg hover:bg-[#79b8ff] transition-colors"
          >
            Start Checking — $5/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] text-[#c9d1d9] px-8 py-3 rounded-lg hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors"
          >
            Learn More
          </a>
        </div>
        <div className="grid grid-cols-3 gap-6 text-center">
          {[['500+', 'Supplements'], ['1,200+', 'Interactions'], ['Real-time', 'Warnings']].map(([val, label]) => (
            <div key={label} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
              <div className="text-2xl font-bold text-[#58a6ff]">{val}</div>
              <div className="text-sm text-[#8b949e]">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wide mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$5</div>
          <div className="text-[#8b949e] mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited supplement checks',
              '500+ supplement database',
              'Real-time interaction warnings',
              'Severity ratings (mild / moderate / severe)',
              'Printable safety reports',
              'New interactions added weekly'
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-2 text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span>
                {feature}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] text-[#0d1117] font-semibold py-3 rounded-lg hover:bg-[#79b8ff] transition-colors"
          >
            Get Started
          </a>
          <p className="text-xs text-[#8b949e] mt-3">Cancel anytime. No hidden fees.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-sm mt-20 pt-8 border-t border-[#30363d]">
        <p>© {new Date().getFullYear()} Supplement Safety Checker. Not a substitute for medical advice.</p>
      </footer>
    </main>
  )
}
