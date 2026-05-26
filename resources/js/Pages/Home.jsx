import { Head, Link } from '@inertiajs/react'
import heroBackground from '../assets/hero-bg.png'
import logo from '../assets/logo.png'

const partners = ['Northfield', 'Pivot Labs', 'Alterra', 'Veridian', 'Cirrus']
const services = [
  {
    title: 'Custom software',
    text: 'Purpose-built platforms shaped around your business logic, workflows, and growth plans.',
  },
  {
    title: 'Web applications',
    text: 'Fast, responsive interfaces with clean user journeys and reliable Laravel foundations.',
  },
  {
    title: 'API development',
    text: 'Secure backend systems, integrations, and data flows built for long-term maintainability.',
  },
  {
    title: 'Product design',
    text: 'Practical product thinking, UI systems, and prototypes that make complex software easier to use.',
  },
]

export default function Home({ app }) {
  const appName = app?.name ?? 'Valvula'

  return (
    <>
      <Head title="Home" />

      <main className="site-shell">
        <header className="site-header">
          <Link className="brand" href="/" aria-label="Valvula home">
            <img src={logo} alt="" />
            <span>
              {appName.slice(0, -1)}
              <strong>{appName.slice(-1)}</strong>
            </span>
          </Link>

          <nav className="main-nav" aria-label="Primary navigation">
            <Link href="/services">Services</Link>
            <Link href="/work">Work</Link>
            <Link href="/process">Process</Link>
            <Link href="/about">About</Link>
            <Link href="/insights">Insights</Link>
          </nav>

          <a className="header-action" href="mailto:hello@valvula.be">
            Let's build
          </a>
        </header>

        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-background" aria-hidden="true">
            <img src={heroBackground} alt="" />
          </div>

          <div className="hero-inner">
            <div className="hero-content">
              <p className="hero-kicker">Software. Engineered for impact.</p>
              <h1 id="hero-title">
                Digital products
                <br />
                built with <span>precision.</span>
              </h1>
              <p className="hero-copy">
                We design and build custom software that powers your business
                forward&mdash;reliable, scalable, and beautifully crafted.
              </p>

              <div className="hero-actions">
                <a className="primary-action" href="mailto:hello@valvula.be">
                  Start a Project
                  <span className="action-arrow" aria-hidden="true" />
                </a>
                <Link className="secondary-action" href="/work">
                  View our work
                  <span className="action-arrow" aria-hidden="true" />
                </Link>
              </div>

              <div className="trusted">
                <p>Trusted by innovative companies</p>
                <div className="trusted-list">
                  {partners.map((partner) => (
                    <span key={partner}>
                      <i aria-hidden="true" />
                      {partner}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="services-section" id="services" aria-labelledby="services-title">
          <div className="services-inner">
            <p className="section-kicker">Services offered</p>
            <div className="services-heading">
              <h2 id="services-title">Software capabilities for serious digital products.</h2>
              <p>
                From strategy and design through backend architecture and front-end
                delivery, Valvula builds systems that are clear, scalable, and ready to operate.
              </p>
            </div>

            <div className="services-grid">
              {services.map((service) => (
                <article className="service-card" key={service.title}>
                  <span aria-hidden="true" />
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
