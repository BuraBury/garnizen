import ContactForm from '../sections/ContactForm.tsx'
import PageLayout from './PageLayout.tsx'

export default function ContactPage() {
    return (
        <PageLayout alwaysShowLogo>
            <ContactForm />
        </PageLayout>
    )
}
