import { navigation, questions, steps } from "../data/site";
import { Airflow, Brand, Icon } from "../components/graphics";
import { HeroDevice } from "../components/hero-device";
import { MobileNavigation } from "../components/mobile-navigation";
import { ServiceSection } from "../components/service-section";
import { WhatsAppButton } from "../components/whatsapp-button";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <header className="site-header wrap" id="inicio">
        <Brand />
        <nav className="desktop-navigation" aria-label="Principal">
          {navigation.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className="header-actions flex items-center">
          <WhatsAppButton label="Orçamento" variant="outline" />
          <MobileNavigation />
        </div>
      </header>

      <main id="conteudo" tabIndex={-1}>
        <section className="hero wrap" aria-labelledby="hero-title">
          <div className="hero-stage">
            <div className="hero-copy">
              <p className="eyebrow"><span />Instalação de ar-condicionado</p>
              <h1 id="hero-title">Conforto que<br /><strong>se instala.</strong></h1>
              <p className="hero-description">
                Seu split bem instalado em casa ou no trabalho, com acabamento caprichado e teste na entrega.
              </p>
              <div className="hero-actions flex flex-wrap items-center">
                <WhatsAppButton label="Pedir orçamento" />
                <a className="text-link" href="#servicos">Ver serviços <Icon name="down" /></a>
              </div>
            </div>
            <div className="hero-visual">
              <Airflow id="breeze" className="hero-airflow" />
              <HeroDevice />
            </div>
          </div>
        </section>

        <ServiceSection />

        <section id="como-funciona" className="process section-space" aria-labelledby="process-title">
          <Airflow id="flow-process" className="process-airflow" />
          <div className="wrap process-inner">
            <div>
              <p className="eyebrow"><span />Como funciona</p>
              <h2 id="process-title">Do pedido ao<br className="process-break" /> primeiro ar frio.</h2>
            </div>
            <ol className="process-steps">
              {steps.map(({ title, description }, index) => (
                <li key={title}>
                  <span className="step-number" aria-hidden="true">0{index + 1}</span>
                  <div><h3>{title}</h3><p>{description}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="duvidas" className="wrap faq section-space" aria-labelledby="faq-title">
          <div>
            <p className="eyebrow"><span />Dúvidas frequentes</p>
            <h2 id="faq-title">Antes de instalar.</h2>
          </div>
          <div className="faq-items">
            {questions.map(({ question, answer }, index) => (
              <details name="duvidas" open={index === 0} key={question}>
                <summary>{question}<span className="faq-toggle"><Icon name="plus" /></span></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="wrap section-space" aria-labelledby="contact-title">
          <div className="contact-panel">
            <Airflow id="flow-contact" className="contact-airflow" />
            <h2 id="contact-title">Quer instalar seu ar?</h2>
            <WhatsAppButton label="Pedir orçamento no WhatsApp" variant="light" />
          </div>
        </section>
      </main>

      <footer className="site-footer wrap">
        <Brand />
        <p>Prévia comercial · WhatsApp em modo de teste</p>
        <a className="text-link" href="#inicio">Voltar ao início <Icon name="up" /></a>
      </footer>
    </>
  );
}
