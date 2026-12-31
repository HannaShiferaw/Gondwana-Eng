import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { departments, images, products, services, site } from '../data/siteContent.js'
import { projects } from '../data/projects.js'
import { CtaBanner, SectionHeading } from '../components/ui.jsx'

export default function Home() {
  // Home shows a readable selection; the Services page lists all services.
  const homeServices = services.slice(0, 6)
  const [featuredService, ...otherServices] = homeServices
  const featuredProducts = products.slice(0, 4)
  const featuredProjects = projects.slice(0, 3)

  return (
    <main>
      {/*
        Hero design: the photograph fills the whole first screen and
        stays bright, with no black gradient. The text sits in a wide
        light-blue band fading in at the bottom, in dark navy type, so
        it is readable, spacious and in the site palette. The subtitle
        states what the company does, taken from the company profile.
      */}
      <section className="hero">
        <img className="hero-image" src={images.hero} alt={images.heroAlt} />
        <div className="hero-band">
          <div className="hero-content">
            <p className="hero-eyebrow">Civil Engineering · Addis Ababa, Ethiopia</p>
            <h1>{site.name}</h1>
            <p className="hero-lead">Geotechnical investigation, highway and bridge design, land survey, GIS and water well drilling, backed by our own soil laboratory and workshop.</p>
            <div className="hero-actions">
              <Link to="/projects" className="button button-dark">Explore Projects</Link>
              <Link to="/contact" className="button button-outline">Contact Us</Link>
            </div>
            <p className="hero-meta">{site.category} · {site.established}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <SectionHeading
              eyebrow="About Gondwana Engineering"
              title="A multi-disciplinary civil engineering firm"
              text="Established in 1998 as Gondwana Consulting Engineers and renamed Gondwana Engineering in 2000, the firm is registered and licensed as a Category I Highway and Bridge Consulting Firm, with its own design studio, soil laboratory, workshop and drilling equipment in Addis Ababa."
            />
            <Link to="/about" className="text-link">Learn more about us <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <figure className="split-media">
            <img src={images.introduction} alt={images.introductionAlt} />
          </figure>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <SectionHeading
            eyebrow="Our solutions"
            title="Our services"
            text="Land survey and GIS, road and bridge design, construction supervision, geotechnical investigation, pavement and materials investigation, laboratory testing, water well drilling and workshop production."
          />
          <div className="editorial-services">
            {/*
              Numbering cause, fixed here rather than by hardcoding a
              visible number: the featured card is the first service in
              homeServices, but it carried no number, while the rows below
              were numbered index + 2 because they follow it. That made
              the section appear to start at 02. The featured card is now
              numbered 01 and the rows keep their correct 02 to 06, so the
              sequence stays correct if services are added, removed or
              reordered in the central data file.
            */}
            <Link to={`/services#${featuredService.id}`} className="service-feature">
              <img src={featuredService.image} alt={featuredService.imageAlt} />
              <div className="service-feature-body">
                <span className="service-feature-label">01 · Featured service</span>
                <h3>{featuredService.title}</h3>
                <p>{featuredService.short}</p>
              </div>
            </Link>
            <div className="service-list">
              {otherServices.map((service, index) => (
                <Link to={`/services#${service.id}`} className="service-row" key={service.id}>
                  <span className="service-row-number">{String(index + 2).padStart(2, '0')}</span>
                  <span>
                    <h3>{service.title}</h3>
                    <p>{service.short}</p>
                  </span>
                  <ArrowRight size={20} aria-hidden="true" className="service-row-arrow" />
                </Link>
              ))}
            </div>
          </div>
          <div className="section-action">
            <Link to="/services" className="button button-secondary">View all services</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Selected work"
            title="Projects"
            text="Road and railway design and construction supervision assignments listed in the company profile, for the Ethiopian Roads Administration, the Addis Ababa City Roads Authority and the Ethiopian Railways Corporation."
          />
          <div className="project-showcase">
            {featuredProjects.map((project, index) => (
              <Link to="/projects" className={`project-card ${index === 0 ? 'large' : ''}`} key={project.id}>
                <img src={project.image} alt={project.imageAlt} />
                <div className="project-body">
                  <span className="project-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="section-action">
            <Link to="/projects" className="button button-secondary">View All Projects</Link>
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <SectionHeading
            eyebrow="Workshop products"
            title="Laboratory accessories and bridge steel bearings"
            text="Laboratory accessories and bridge steel bearings produced in the company’s own workshop, shown with photographs of our laboratory and workshop."
          />
          <div className="card-grid four">
            {featuredProducts.map((product) => (
              <article className="card product-card" key={product.id}>
                <img src={product.image} alt={product.imageAlt} />
                <div className="card-body">
                  <p className="product-category">{product.category}</p>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="section-action">
            <Link to="/products" className="button button-secondary">Browse all products</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Our departments and workshop"
            title="Design, geotechnical, laboratory and workshop"
            text="The Design and Supervision, Geotechnical and Laboratory departments and the company workshop, as shown in the company profile."
          />
          <div className="card-grid four">
            {departments.map((department) => (
              <article className="card" key={department.id}>
                <img src={department.image} alt={department.imageAlt} />
                <div className="card-body">
                  <h3>{department.name}</h3>
                  <p>{department.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Tell us about your project"
        text="Visit our head office near Saris Telecommunication in Addis Ababa to discuss your investigation, design, supervision or drilling enquiry."
      />
    </main>
  )
}
