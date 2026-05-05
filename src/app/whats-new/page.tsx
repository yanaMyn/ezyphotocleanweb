import { Metadata } from 'next'
import { siteConfig } from '@/data/siteConfig'
import { Sparkles, Zap, Bug } from 'lucide-react'

export const metadata: Metadata = {
  title: `What's New - ${siteConfig.name} | Latest Updates & Features`,
  description:
    'Discover the latest features, performance improvements, and bug fixes in Ezy Photo Clean. New adaptive theme, faster rescans, full-screen reviewer, and more.',
  keywords: [
    'ezy photo clean updates',
    'whats new',
    'release notes',
    'photo cleaner features',
    'app updates',
  ],
  openGraph: {
    title: `What's New - ${siteConfig.name}`,
    description: 'A fresh look. A faster cleanup. See the latest updates.',
    type: 'website',
  },
}

type ChangeItem = {
  title: string
  description: string
}

const features: ChangeItem[] = [
  {
    title: 'Adaptive light & dark theme',
    description:
      'The whole app now follows your system appearance. The new palette uses a signature cyan-to-magenta gradient for primary actions and a soft, layered glass surface for cards.',
  },
  {
    title: 'Brand-new Settings tab',
    description:
      'A dedicated home for your subscription status, "What\'s New", App Store rating, share-the-app, Instagram, plus privacy, terms, and support — all in one place with the app icon and total storage freed up top.',
  },
  {
    title: 'Pinch to zoom in the full-screen reviewer',
    description:
      'Pinch, pan, or double-tap any photo while reviewing. Swipe-to-delete pauses while you\'re zoomed so you can inspect details safely.',
  },
  {
    title: 'Share photos and videos from review',
    description:
      'A new share button in the full-screen reviewer sends the original-quality file to Photos, Messages, Mail, AirDrop, WhatsApp, Instagram, Drive, Threads, ChatGPT, Telegram, TikTok, Notion, Google Maps and more.',
  },
  {
    title: 'Smarter cleanup celebrations',
    description:
      'Small cleanups now pop up a quick toast confirmation; big batches still get the full celebration screen so the moments that matter feel rewarding.',
  },
  {
    title: 'In-app rate prompt',
    description:
      "If the app has helped you free meaningful storage, we'll quietly ask once per version — never twice. Tapping \"Not Now\" gives you a 30-day cooldown.",
  },
  {
    title: 'Premium status everywhere',
    description:
      'The Settings entry now flips to a gold crown the moment you\'re a Premium subscriber, with a clear "Go Premium" call-to-action when you\'re not.',
  },
]

const improvements: ChangeItem[] = [
  {
    title: 'Up to 10× faster rescans',
    description:
      'Video frame fingerprints, AI category labels, and reverse-geocoded locations now persist between scans, so the second pass is nearly instant.',
  },
  {
    title: 'Faster duplicate detection on large libraries',
    description:
      'Photo similarity now uses bucketed hashing so finding duplicates among ten thousand photos completes in moments instead of seconds.',
  },
  {
    title: 'Full-photo viewing',
    description:
      "The full-screen reviewer now shows the entire frame instead of a center-cropped square — every pixel is visible, regardless of the photo's aspect ratio.",
  },
  {
    title: 'Subscription transparency',
    description:
      'Auto-renew terms now appear right above the upgrade button, and Premium status correctly reflects expiration, refunds, and Apple-granted grace periods.',
  },
  {
    title: 'Tab memory after scanning',
    description:
      'Scans triggered from any tab now return you to that tab when finished, instead of jumping you to a different one.',
  },
  {
    title: 'Refined gradients and surfaces',
    description:
      'Linear gradients on primary buttons and category cards now blend cleanly with the surrounding glass material. The home and results screens read sharper in both light and dark mode.',
  },
]

const fixes: ChangeItem[] = [
  {
    title: 'Empty placeholders in All Photos',
    description:
      'Deleting from a category, the swipe reviewer, or the system Photos app no longer leaves blank placeholder thumbnails behind in the All Photos grid.',
  },
  {
    title: 'Video audio',
    description:
      'Videos now play with sound regardless of the silent switch — matching the behavior of every standard video app on iOS.',
  },
  {
    title: 'Photos shared to other apps now recognized as images',
    description:
      'Receiving apps (WhatsApp, Telegram, etc.) now consistently decode shared photos as images rather than opaque attachments.',
  },
  {
    title: 'Toasts in detail screens',
    description:
      'Confirmation toasts now appear correctly when deleting from category detail or All Photos, instead of being hidden behind the sheet.',
  },
  {
    title: 'Subscription verification',
    description:
      "Apple's transaction verification stream now logs and gracefully handles unverified renewal payloads instead of silently dropping them.",
  },
]

function ChangeSection({
  label,
  title,
  icon: Icon,
  gradient,
  items,
}: {
  label: string
  title: string
  icon: typeof Sparkles
  gradient: string
  items: ChangeItem[]
}) {
  return (
    <section className="glass-card mb-6 rounded-2xl p-6 sm:p-8 elegant-shadow">
      <header className="mb-6 flex items-center gap-3">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r ${gradient} px-3 py-1 text-xs font-bold uppercase tracking-wider text-white`}
        >
          <Icon className="h-3.5 w-3.5" />
          {label}
        </span>
        <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{title}</h2>
      </header>

      <ul className="space-y-0">
        {items.map((item, index) => (
          <li
            key={item.title}
            className={`relative py-4 pl-6 ${
              index !== 0 ? 'border-t border-border/60' : 'pt-1'
            }`}
          >
            <span
              className="absolute left-0 top-[1.4rem] h-2 w-2 rounded-full bg-gradient-to-br from-primary to-accent shadow-[0_0_0_3px_rgba(59,130,246,0.12)]"
              aria-hidden="true"
            />
            <h3 className="mb-1 text-base font-semibold leading-snug">{item.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function WhatsNewPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-violet-50 to-purple-50 dark:from-background dark:via-background dark:to-background">
      <section className="relative overflow-hidden pt-28 pb-10 sm:pt-32 lg:pt-36">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-violet-600 to-purple-600 opacity-10" />
        <div className="container relative z-10 mx-auto max-w-3xl px-4 lg:px-8">
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
              What&apos;s New
            </span>
            <span className="inline-block rounded-full border border-border/60 bg-background/60 px-3 py-1 text-xs font-semibold tabular-nums backdrop-blur">
              Version 2026.05.05
            </span>
          </div>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            A fresh look.{' '}
            <span className="bg-gradient-to-br from-primary via-primary/90 to-accent bg-clip-text text-transparent">
              A faster cleanup.
            </span>
          </h1>
          <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
            This release brings a brand-new adaptive theme, a dedicated Settings hub, and a polished
            full-screen reviewer — plus rescans that are dramatically faster on big libraries and
            instant sharing to all the apps you use.
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="container mx-auto max-w-3xl px-4 lg:px-8">
          <ChangeSection
            label="New"
            title="Features"
            icon={Sparkles}
            gradient="from-blue-500 to-violet-500"
            items={features}
          />
          <ChangeSection
            label="Improved"
            title="Performance & polish"
            icon={Zap}
            gradient="from-emerald-500 to-teal-500"
            items={improvements}
          />
          <ChangeSection
            label="Fixed"
            title="Bug fixes"
            icon={Bug}
            gradient="from-rose-500 to-orange-400"
            items={fixes}
          />

          <div className="glass-card mt-10 rounded-2xl p-8 text-center elegant-shadow">
            <p className="text-base text-muted-foreground">
              Thanks for using {siteConfig.name} — keep clearing space.
            </p>
            <a
              href={siteConfig.appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-primary to-accent px-8 py-3 font-semibold text-white transition-all hover:scale-105 elegant-shadow"
            >
              Download on the App Store
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
