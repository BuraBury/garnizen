import Header from '../components/Header.tsx'
import Hero from '../sections/Hero.tsx'
import Prices from '../sections/Prices.tsx'
import Treatments from '../sections/Treatments.tsx'

export default function HomePage() {
    return (
        <>
            <Header />
            <main>
                <Hero />
                <Treatments />
                <Prices />
            </main>
        </>
    )
}
