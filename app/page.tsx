import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { IslamicPattern } from "@/components/islamic-pattern"
import { BookOpen, Calendar, Podcast, Heart, MessageCircle, Users } from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-stone-50 dark:from-emerald-950/30 dark:via-background dark:to-stone-950/30">
        <IslamicPattern />
        <div className="container relative mx-auto px-4 py-20 sm:px-6 lg:px-8 lg:py-32">
          <div className="mx-auto max-w-3xl text-center">
            {/* Quranic Verse in Arabic */}
            <div className="mb-8 text-4xl font-semibold text-primary sm:text-5xl lg:text-6xl" dir="rtl">
              ٱقْرَأْ بِٱسْمِ رَبِّكَ ٱلَّذِى خَلَقَ
            </div>

            {/* Translation */}
            <p className="mb-4 text-xl text-muted-foreground sm:text-2xl">
              "Bacalah dengan (menyebut) nama Tuhanmu yang menciptakan"
            </p>
            <p className="mb-12 text-sm text-muted-foreground">(QS. Al-Alaq: 1)</p>

            {/* CTA Buttons */}
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/artikel">
                <Button size="lg" className="w-full min-w-[200px] rounded-xl sm:w-auto">
                  <BookOpen className="mr-2 h-5 w-5" />
                  Belajar Islam
                </Button>
              </Link>
              <Link href="/tanya-ustadz">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full min-w-[200px] rounded-xl sm:w-auto bg-transparent"
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Tanya Ustadz
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl text-balance">
            Pelajari Islam dengan Mudah
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground text-pretty">
            Akses berbagai sumber ilmu Islam, dari artikel, kajian, hingga doa harian dalam satu platform
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Artikel Islami Card */}
          <Link href="/artikel" className="group">
            <Card className="h-full transition-all hover:shadow-lg hover:border-primary/50">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <BookOpen className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">Artikel Islami</CardTitle>
                <CardDescription>Baca artikel seputar aqidah, fiqih, akhlak, dan sirah nabawiyah</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-primary font-medium group-hover:underline">Jelajahi Artikel →</p>
              </CardContent>
            </Card>
          </Link>

          {/* Kajian Card */}
          <Link href="/kajian" className="group">
            <Card className="h-full transition-all hover:shadow-lg hover:border-primary/50">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Calendar className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">Kajian Rutin</CardTitle>
                <CardDescription>Ikuti kajian rutin dengan ustadz-ustadz terpercaya</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-primary font-medium group-hover:underline">Lihat Jadwal →</p>
              </CardContent>
            </Card>
          </Link>

          {/* Podcast Card */}
          <Link href="/artikel?kategori=podcast" className="group">
            <Card className="h-full transition-all hover:shadow-lg hover:border-primary/50">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Podcast className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">Podcast Islam</CardTitle>
                <CardDescription>Dengarkan podcast inspiratif tentang kehidupan Islami</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-primary font-medium group-hover:underline">Dengarkan Podcast →</p>
              </CardContent>
            </Card>
          </Link>

          {/* Doa Harian Card */}
          <Link href="/doa" className="group">
            <Card className="h-full transition-all hover:shadow-lg hover:border-primary/50">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Heart className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">Doa Harian</CardTitle>
                <CardDescription>Pelajari doa dan dzikir untuk kehidupan sehari-hari</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-primary font-medium group-hover:underline">Lihat Doa →</p>
              </CardContent>
            </Card>
          </Link>

          {/* Tanya Ustadz Card */}
          <Link href="/tanya-ustadz" className="group">
            <Card className="h-full transition-all hover:shadow-lg hover:border-primary/50">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <MessageCircle className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">Tanya Ustadz</CardTitle>
                <CardDescription>Ajukan pertanyaan seputar Islam kepada ustadz kami</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-primary font-medium group-hover:underline">Kirim Pertanyaan →</p>
              </CardContent>
            </Card>
          </Link>

          {/* Tentang Kami Card */}
          <Link href="/about" className="group">
            <Card className="h-full transition-all hover:shadow-lg hover:border-primary/50">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Users className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">Tentang Kami</CardTitle>
                <CardDescription>Kenali misi dan visi dakwah kami</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-primary font-medium group-hover:underline">Selengkapnya →</p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <IslamicPattern />
        <div className="container relative mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl text-balance">Mulai Perjalanan Belajar Islam Anda</h2>
            <p className="mb-8 text-lg text-primary-foreground/90 text-pretty">
              Bergabunglah dengan ribuan Muslim yang telah memperdalam ilmu agama melalui platform kami
            </p>
            <Link href="/artikel">
              <Button size="lg" variant="secondary" className="min-w-[200px] rounded-xl">
                Mulai Belajar Sekarang
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
