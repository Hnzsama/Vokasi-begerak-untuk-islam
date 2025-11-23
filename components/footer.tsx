import Link from "next/link"
import { Facebook, Twitter, Instagram, Youtube } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* About */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-foreground">Dakwah Islam</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Platform dakwah Islam modern untuk mempelajari Al-Quran, Hadits, dan ajaran Islam dengan mudah dan
              menyenangkan.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-foreground">Menu Cepat</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/artikel" className="text-muted-foreground transition-colors hover:text-primary">
                  Artikel Islami
                </Link>
              </li>
              <li>
                <Link href="/kajian" className="text-muted-foreground transition-colors hover:text-primary">
                  Jadwal Kajian
                </Link>
              </li>
              <li>
                <Link href="/doa" className="text-muted-foreground transition-colors hover:text-primary">
                  Doa & Dzikir
                </Link>
              </li>
              <li>
                <Link href="/tanya-ustadz" className="text-muted-foreground transition-colors hover:text-primary">
                  Tanya Ustadz
                </Link>
              </li>
            </ul>
          </div>

          {/* Category Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-foreground">Kategori</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/artikel?kategori=aqidah"
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  Aqidah
                </Link>
              </li>
              <li>
                <Link
                  href="/artikel?kategori=fiqih"
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  Fiqih
                </Link>
              </li>
              <li>
                <Link
                  href="/artikel?kategori=akhlak"
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  Akhlak
                </Link>
              </li>
              <li>
                <Link
                  href="/artikel?kategori=sirah"
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  Sirah Nabawiyah
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-foreground">Ikuti Kami</h3>
            <div className="flex gap-3">
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                aria-label="YouTube"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>© {currentYear} Dakwah Islam. Semua hak dilindungi undang-undang.</p>
        </div>
      </div>
    </footer>
  )
}
