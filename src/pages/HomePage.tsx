import PhotoPlaceholder from '../components/PhotoPlaceholder.tsx'
import About from '../sections/About.tsx'
import Hero from '../sections/Hero.tsx'
import Prices from '../sections/Prices.tsx'
import Treatments from '../sections/Treatments.tsx'
import PageLayout from './PageLayout.tsx'

export default function HomePage() {
    return (
        <PageLayout>
            <Hero />
            <About />
            <Treatments />
            <Prices />
            <PhotoPlaceholder className="aspect-4/5 w-full md:aspect-auto md:h-svh" />
        </PageLayout>
    )
}
