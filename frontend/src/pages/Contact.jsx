import { useSearchParams } from 'react-router-dom'
import { Building2, MapPin, Phone, Printer } from 'lucide-react'
import { departments, images, site } from '../data/siteContent.js'
import { PageHero, SectionHeading } from '../components/ui.jsx'

export default function Contact() {
  const [searchParams] = useSearchParams()
  const product = searchParams.get('product')

  return (
    <main>
      <PageHero
        title="Contact"
        text="Visit our head office in Addis Ababa to discuss a geotechnical investigation, road or bridge design, construction supervision, drilling, materials testing or workshop product enquiry."
        image={images.contactHero}
        imageAlt={images.contactHeroAlt}
      />

      <section className="section">
        <div className="container contact-layout">
          <div>
            <SectionHeading
              eyebrow="Get in touch"
              title="Head office"
              text="Our head office, design studio, laboratory, workshop and display room are near Saris Telecommunication in Addis Ababa."
            />
            <ul className="contact-details">
              <li>
                <MapPin size={20} aria-hidden="true" />
                <div><strong>Address</strong><span>{site.address}</span></div>
              </li>
              <li>
                <Building2 size={20} aria-hidden="true" />
                <div><strong>Postal address</strong><span>{site.postalAddress}</span></div>
              </li>
              <li>
                <Phone size={20} aria-hidden="true" />
                <div><strong>Phone</strong><span>{site.phone}</span></div>
              </li>
              <li>
                <Printer size={20} aria-hidden="true" />
                <div><strong>Fax</strong><span>{site.fax}</span></div>
              </li>
            </ul>
            {product && (
              <p className="notice notice-info">
                <span>You are enquiring about <strong>{product}</strong>. Please mention this item when you call or visit our head office.</span>
              </p>
            )}
          </div>

          <div>
            <SectionHeading
              eyebrow="Enquiries"
              title="Departments and workshop"
              text="The Design and Supervision, Geotechnical and Laboratory departments and the company workshop, as shown in the company profile."
            />
            <div className="card-grid two">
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
        </div>
      </section>
    </main>
  )
}
