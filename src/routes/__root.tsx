import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import { usePlayaLenis } from '@/lib/motion'
import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      {
        title:
          'FasoTransit par KONVELBO Samuel | Transit, Fret & Envoi de Colis vers le Burkina Faso',
      },
      {
        name: 'description',
        content:
          'Fret aérien, fret maritime, dédouanement, groupage diaspora et transport routier depuis Lomé, Abidjan, Tema et Cotonou vers Ouagadougou (Secteur 5, Samadin) et Bobo-Dioulasso.',
      },
    ],
    links: [{ rel: 'stylesheet', href: appCss }],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  usePlayaLenis()

  return (
    <html lang="fr">
      <head>
        <HeadContent />
      </head>
      <body id="top">
        <a href="#main-content" className="p-skip-link">
          Aller au contenu principal
        </a>
        <SiteHeader />
        <div id="main-content">{children}</div>
        <SiteFooter />
        <Scripts />
      </body>
    </html>
  )
}
