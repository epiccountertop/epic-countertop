import ProjectGuides from "../../components/project-guides";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pages } from "../../lib/pages";
import { additionalAreas, serviceName } from "../../lib/local-links";
import { areas } from "../../lib/areas";
import { services } from "../../lib/services";
import { projects } from "../../lib/catalog";
import { Editorial, CallToAction } from "../../components/editorial";
import { meta } from "../../lib/seo";
type Props = { params: Promise<{ info: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(pages).map((info) => ({ info }));
}
export async function generateMetadata({ params }: Props) {
  const { info } = await params;
  if (!Object.hasOwn(pages, info)) notFound();
  return meta(...pages[info], "/" + info);
}
export default async function Page({ params }: Props) {
  const { info } = await params;
  if (!Object.hasOwn(pages, info)) notFound();
  const content: Record<string, React.ReactNode> = {
    "about-us": (
      <>
        <p className="sub">
          Custom stone surfaces, from the first measurement to the final fit.
        </p>
        <p>
          EPIC Countertop works with Florida homeowners, remodelers, cabinet
          shops, and builders. Our work starts with the room itself: cabinet
          layout, sink selection, appliance clearances, and how you want the
          finished space to feel.
        </p>
        <h2>How your project comes together</h2>
        <p>
          We review the scope, take a digital template of the installed
          cabinets, plan the slab cuts, fabricate the pieces, and coordinate
          delivery and installation with your project team.
        </p>
        <CallToAction />
      </>
    ),
    services: (
      <>
        <p className="sub">
          Choose a surface or explore the room you’re remodeling.
        </p>
        {services.map((s) => (
          <section key={s.slug}>
            <h2>
              <Link href={"/services/" + s.slug}>{s.title}</Link>
            </h2>
            <p>{s.text}</p>
          </section>
        ))}
        <ProjectGuides section="services" />
        <CallToAction />
      </>
    ),
    gallery: (
      <>
        <p className="sub">
          Ideas for the surfaces that bring a room together.
        </p>
        <p className="gallery-note">
          These images illustrate design possibilities. Ask our team for
          examples relevant to your project.
        </p>
        <div className="project-grid">
          {projects.map((p) => (
            <Link
              key={p.image}
              className="project"
              href={"/free-estimate?project=" + encodeURIComponent(p.value)}
            >
              <img
                src={"/images/project-" + p.image + ".webp"}
                width="752"
                height="940"
                alt={p.alt}
              />
              {p.label}
            </Link>
          ))}
        </div>
        <CallToAction />
      </>
    ),
    "service-areas": (
      <>
        <p className="sub">
          We serve Florida homeowners and contractors. Enter the project ZIP
          code in your estimate request to confirm the service location.
        </p>
        <div className="links">
          {areas.map((a) => (
            <Link key={a.slug} href={"/florida/" + a.slug + "/countertops"}>
              {a.name}
            </Link>
          ))}
        </div>
        {additionalAreas.length > 0 && (
          <section className="faq" aria-labelledby="more-areas">
            <h2 id="more-areas">More Florida communities</h2>
            <p>Choose a city to explore countertop options for your project.</p>
            {additionalAreas.map(({ name, pages: guides }) => (
              <details key={name}>
                <summary>{name}</summary>
                <div className="links">
                  {guides.map(guide => (
                    <Link prefetch={false} key={guide.path} href={guide.path}>
                      {serviceName(guide)}
                    </Link>
                  ))}
                </div>
              </details>
            ))}
          </section>
        )}
        <p>
          Working in another Florida community? The form also accepts valid
          Florida ZIP codes outside the cities listed above.
        </p>
        <CallToAction />
      </>
    ),
    "for-contractors": (
      <>
        <p className="sub">
          Templating, fabrication, and installation for general contractors,
          builders, remodelers, and cabinet shops.
        </p>
        <h2>Before templating</h2>
        <p>
          Share the cabinet drawings, jobsite ZIP code, sink and appliance
          models, and your target installation window. Let us know who can
          approve seams, edge profiles, and layout changes on site.
        </p>
        <h2>From shop drawings to the jobsite</h2>
        <p>
          We coordinate field measurements once cabinets are set. After the slab
          selection and layout are approved, we confirm fabrication timing and
          access for the installation crew. Multiple units or phases can be
          reviewed together.
        </p>
        <h2>Start with the scope you have</h2>
        <p>
          An estimated square footage is enough for the first conversation. If
          you already have a scope or quote, our team can review the specified
          material, cutouts, and installation details with you.
        </p>
        <CallToAction />
      </>
    ),
    contact: (
      <>
        <p className="sub">
          Tell us what you’re building. A member of the EPIC team will follow up
          about your requested estimate.
        </p>
        <CallToAction />
        <h2>Already have a request?</h2>
        <p>
          Reply to the team member who contacted you and include your EPIC
          reference code. For general inquiries or a privacy request, email our
          team.
        </p>
        <a className="text-link" href="mailto:epiccountertop@gmail.com">
          Email EPIC Countertop
        </a>
        <h2>Trade projects</h2>
        <p>
          For phased construction or cabinet installation schedules, visit our{" "}
          <Link href="/for-contractors">contractor page</Link>.
        </p>
      </>
    ),
    "privacy-policy": (
      <>
        <p>
          EPIC Countertop uses the information you provide to review and respond
          to countertop estimate requests.
        </p>
        <h2>Information we use</h2>
        <p>
          We collect the project type, material, approximate size, timeline,
          project ZIP code and postal city, name, phone, email, and your contact
          preferences. We store the time and version of the estimate permission
          with the request.
        </p>
        <h2>Contact and providers</h2>
        <p>
          We use these details to prepare estimates and coordinate service.
          Promotional email requires a separate opt-in. Reply STOP to end texts,
          or reply to an email to withdraw a preference. We do not sell estimate
          requests to lead brokers.
        </p>
        <p>
          Service providers help us host the site, store requests, and deliver
          notifications. Our ZIP lookup may send the ZIP code to Zippopotam.us
          when it is absent from the local directory.
        </p>
        <h2>Site measurement</h2>
        <p>
          The site uses first-party cookies to assign a page version and count
          visits. We may store campaign parameters and advertising click
          identifiers with an estimate. When configured, Google and Meta tools
          measure site activity and conversions. Meta’s server integration may
          use hashed contact details to match a submitted conversion. We
          suppress optional advertising tags and server conversion delivery when
          Global Privacy Control is enabled.
        </p>
        <h2>Your information</h2>
        <p>
          We keep project records for estimating, customer support, and business
          recordkeeping. Contact our team to request access, a correction, or
          deletion. We may verify your identity before acting on a request.
        </p>
        <Link href="/contact">Contact EPIC Countertop</Link>
      </>
    ),
    "terms-of-service": (
      <>
        <p>
          This site is operated by EPIC Countertop for homeowners and trade
          professionals considering a Florida countertop project.
        </p>
        <h2>Free estimates</h2>
        <p>
          A request starts a complimentary, no-obligation estimate conversation.
          Final price, materials, scope, installation date, and payment terms
          require separate agreement after the team reviews the project and its
          measurements.
        </p>
        <h2>Materials and scheduling</h2>
        <p>
          Natural stone varies from slab to slab. Images and samples are
          illustrative. Selection of the actual slab, final cabinet condition,
          appliance specifications, access, and installation details can affect
          timing and price.
        </p>
        <h2>Contact permission</h2>
        <p>
          By submitting the form you authorize project-related follow-up through
          the contact methods shown. Promotional email is optional and can be
          declined or withdrawn.
        </p>
        <h2>Website use</h2>
        <p>
          Provide accurate project information and only submit details you are
          authorized to share. Use the site for genuine inquiries. Questions
          about your request can be sent through our{" "}
          <Link href="/contact">contact page</Link>.
        </p>
      </>
    ),
  };
  return (
    <Editorial path={"/" + info} title={pages[info][0]}>
      {content[info]}
    </Editorial>
  );
}
