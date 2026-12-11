import { additionalServices, whatsappLink } from "../data/site";
import { Icon } from "./graphics";

const imageRoot = `${process.env.NEXT_PUBLIC_BASE_PATH}/images`;

export function ServiceSection() {
  return (
    <section id="servicos" className="wrap section-space" aria-labelledby="services-title">
      <div className="section-intro">
        <div>
          <p className="eyebrow"><span />Serviços</p>
          <h2 id="services-title">Seu ar em boas mãos.</h2>
        </div>
        <p className="section-note">Instale um split novo ou cuide do aparelho que você já tem.</p>
      </div>
      <div className="service-grid">
        <article className="installation-card">
          <img
            src={`${imageRoot}/instalacao-split.jpg`}
            srcSet={`${imageRoot}/instalacao-split-640.jpg 640w, ${imageRoot}/instalacao-split.jpg 1200w`}
            sizes="(max-width: 720px) 92vw, (max-width: 1280px) 54vw, 690px"
            width={1200}
            height={800}
            alt="Técnico trabalhando na instalação de um split em um apartamento"
            loading="lazy"
            decoding="async"
          />
          <div className="installation-copy">
            <h3>Instalação de split</h3>
            <p>Montagem das unidades, passagem da tubulação e teste de funcionamento.</p>
            <a className="service-link" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              Orçar instalação <Icon name="arrow" />
            </a>
          </div>
        </article>
        <div className="other-services">
          {additionalServices.map(({ title, description, linkText, message, icon }) => (
            <article className="service-card" key={title}>
              <span className="service-icon"><Icon name={icon} /></span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
                <a className="service-link" href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
                  {linkText} <Icon name="arrow" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
