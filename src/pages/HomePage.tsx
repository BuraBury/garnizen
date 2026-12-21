import Header from '../components/Header.tsx'
import PhotoPlaceholder from '../components/PhotoPlaceholder.tsx'
import About from '../sections/About.tsx'
import Contact from '../sections/Contact.tsx'
import Hero from '../sections/Hero.tsx'
import Prices from '../sections/Prices.tsx'
import Treatments from '../sections/Treatments.tsx'

export default function HomePage() {
    return (
        <>
            <Header />
            <main>
                <Hero />
                <About />
                <Treatments />
                <Prices />
                <PhotoPlaceholder className="aspect-4/5 w-full md:aspect-auto md:h-svh" />
                <Contact />
            </main>
        </>
    )
}
