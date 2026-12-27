import Prices from '../sections/Prices.tsx'
import PageLayout from './PageLayout.tsx'

export default function PricesPage() {
    return (
        <PageLayout>
            <div className="pt-header">
                <Prices />
            </div>
        </PageLayout>
    )
}
