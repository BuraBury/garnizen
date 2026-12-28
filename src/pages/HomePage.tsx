import studioBathroom from '../assets/studio-bathroom.jpg'
import texts from '../data/texts.json'
import About from '../sections/About.tsx'
import BeforeWeMeet from '../sections/BeforeWeMeet.tsx'
import ContactTeaser from '../sections/ContactTeaser.tsx'
import Hero from '../sections/Hero.tsx'
import Treatments from '../sections/Treatments.tsx'
import PageLayout from './PageLayout.tsx'

export default function HomePage() {
    return (
        <PageLayout startsWithHero>
            <Hero />
            <About />
            <Treatments />
            <img
                src={studioBathroom}
                alt={texts.home.photoAlt}
                width={1163}
                height={941}
                loading="lazy"
                className="aspect-4/5 w-full object-cover md:aspect-auto md:h-svh"
            />
            <BeforeWeMeet />
            <ContactTeaser />
        </PageLayout>
    )
}
