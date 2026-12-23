import ArrowLink from '../components/ArrowLink.tsx'
import Crown from '../components/Crown.tsx'
import CopyButton from '../components/CopyButton.tsx'
import FacebookIcon from '../components/icons/FacebookIcon.tsx'
import GoogleIcon from '../components/icons/GoogleIcon.tsx'
import InstagramIcon from '../components/icons/InstagramIcon.tsx'
import { Section, SectionHeading } from '../components/Section.tsx'
import SocialLink from '../components/SocialLink.tsx'
import { facebookUrl, googleUrl, instagramUrl } from '../data/links.ts'
import texts from '../data/texts.json'
import { keepShortWords } from '../lib/keepShortWords.ts'

const mapUrl = (lines: string[]) =>
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lines.join(', '))}`

export default function Contact() {
    const { heading, farewell, instagram, facebook, google, phone, email, address, policy } =
        texts.contact
    const rows = [
        {
            label: phone.label,
            href: `tel:${phone.value.replaceAll(' ', '')}`,
            lines: [phone.value],
        },
        { label: email.label, href: `mailto:${email.value}`, lines: [email.value] },
        { label: address.label, href: mapUrl(address.lines), lines: address.lines },
    ]

    return (
        <Section
            id="kontakt"
            className="relative bg-olive px-gutter pt-crown pb-section max-md:pt-20"
        >
            <Crown className="text-accent/30" />
            <div className="page-width grid gap-x-column gap-y-8 md:gap-y-12 md:grid-cols-[3fr_7fr]">
                <div className="contents md:block">
                    <div className="sr-only">
                        <SectionHeading>{heading}</SectionHeading>
                    </div>
                    <p className="font-display text-[clamp(2.75rem,12vw,4rem)] leading-none font-medium tracking-[-0.03em] text-accent italic max-md:pb-4 md:text-display md:leading-none">
                        {farewell}
                    </p>
                    <div className="flex gap-4 max-md:order-last md:mt-8">
                        <SocialLink
                            href={instagramUrl}
                            label={instagram}
                            icon={<InstagramIcon />}
                        />
                        <SocialLink href={facebookUrl} label={facebook} icon={<FacebookIcon />} />
                        <SocialLink href={googleUrl} label={google} icon={<GoogleIcon />} />
                    </div>
                </div>
                <address className="grid gap-8 not-italic max-md:-mt-8 md:gap-10">
                    {rows.map(({ label, href, lines }) => (
                        <ArrowLink
                            key={label}
                            href={href}
                            accent
                            className="rise first:border-t-0 max-md:first:animate-none"
                        >
                            <span className="grid gap-2 pt-3 md:gap-3">
                                <span className="eyebrow">{label}</span>
                                <span className="font-display text-[clamp(1.25rem,7vw,1.875rem)]/[1.2] font-normal whitespace-nowrap text-porcelain md:text-4xl">
                                    {lines.map((line) => (
                                        <span key={line} className="block">
                                            {line}
                                        </span>
                                    ))}
                                </span>
                            </span>
                        </ArrowLink>
                    ))}
                </address>
                <div className="rise grid gap-5 border-t-[1.5px] border-current pt-4 md:col-start-2 lg:col-span-2 lg:col-start-1">
                    <h3 className="eyebrow">{policy.heading}</h3>
                    <div className="grid gap-5 lg:grid-cols-3 lg:gap-x-column">
                        {policy.paragraphs.map((paragraph) => (
                            <p key={paragraph} className="max-w-[60ch] font-normal text-pretty">
                                {keepShortWords(paragraph)}
                            </p>
                        ))}
                    </div>
                    <div className="mt-3 grid gap-2">
                        <span className="eyebrow">{policy.bank.label}</span>
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                            <span className="font-display text-2xl font-normal tabular-nums md:text-3xl">
                                {policy.bank.number}
                            </span>
                            <CopyButton
                                text={policy.bank.number.replaceAll(' ', '')}
                                label={policy.bank.copy}
                                doneLabel={policy.bank.copied}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    )
}
