export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-medium px-3 py-1 rounded-full mb-6">
          Developer Tools · $14/mo
        </span>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Route Changelog Updates to<br />
          <span className="text-[#58a6ff]">Affected Stakeholders Automatically</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Connect your Git repos, let AI analyze every commit and PR, and automatically notify the right people — via email, Slack, or webhooks — based on what actually changed.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Get Started for $14/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">No credit card required to try. Cancel anytime.</p>
      </section>

      {/* How it works */}
      <section className="mb-20 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { step: '01', title: 'Connect Repos', desc: 'Link your GitHub, GitLab, or Bitbucket repositories in seconds.' },
          { step: '02', title: 'Define Ownership', desc: 'Map code paths and services to the teams and stakeholders who own them.' },
          { step: '03', title: 'Auto-Notify', desc: 'AI analyzes each change and routes alerts to exactly the right people.' },
        ].map(({ step, title, desc }) => (
          <div key={step} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-[#58a6ff] text-xs font-bold mb-2">{step}</div>
            <div className="text-white font-semibold mb-1">{title}</div>
            <div className="text-[#8b949e] text-sm">{desc}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold text-sm mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$14</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited repositories',
              'AI-powered change analysis',
              'Email, Slack & webhook routing',
              'Custom ownership rules',
              'PR & commit-level granularity',
              'Priority support',
            ].map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Start Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'Which Git providers are supported?',
              a: 'GitHub, GitLab, and Bitbucket are fully supported via webhooks and API integrations.',
            },
            {
              q: 'How does the AI determine who to notify?',
              a: 'It combines your ownership rules (code path → team mappings) with AI analysis of the diff to identify affected features and services, then routes to the right stakeholders.',
            },
            {
              q: 'Can I customize notification channels per team?',
              a: 'Yes. Each team can configure their preferred channel — email, Slack workspace/channel, or a custom webhook endpoint.',
            },
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-white font-semibold mb-2">{q}</div>
              <div className="text-[#8b949e] text-sm">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs">
        © {new Date().getFullYear()} Changelog Stakeholder Impact Router. All rights reserved.
      </footer>
    </main>
  )
}
