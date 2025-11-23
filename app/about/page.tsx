import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { IslamicPattern } from "@/components/islamic-pattern"
import { Target, Eye, Heart, Users, BookOpen, Award } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-stone-50 dark:from-emerald-950/30 dark:via-background dark:to-stone-950/30">
        <IslamicPattern />
        <div className="container relative mx-auto px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-4 text-4xl font-bold text-foreground sm:text-5xl text-balance">Tentang Dakwah Islam</h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Platform dakwah digital yang berkomitmen untuk menyebarkan ajaran Islam dengan cara yang mudah dipahami
              dan diamalkan
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Visi */}
          <Card className="overflow-hidden">
            <CardHeader className="bg-primary/5">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Eye className="h-6 w-6" />
              </div>
              <CardTitle className="text-2xl">Visi Kami</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="leading-relaxed text-muted-foreground">
                Menjadi platform dakwah Islam terdepan yang menginspirasi umat Muslim di seluruh dunia untuk memahami,
                mencintai, dan mengamalkan ajaran Islam dalam kehidupan sehari-hari dengan penuh kesadaran dan
                keikhlasan.
              </p>
            </CardContent>
          </Card>

          {/* Misi */}
          <Card className="overflow-hidden">
            <CardHeader className="bg-primary/5">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Target className="h-6 w-6" />
              </div>
              <CardTitle className="text-2xl">Misi Kami</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <ul className="space-y-2 leading-relaxed text-muted-foreground">
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>Menyediakan konten Islami yang berkualitas dan mudah dipahami</span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>Memfasilitasi pembelajaran Al-Quran dan Hadits</span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>Membangun komunitas Muslim yang saling mendukung</span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>Menjawab pertanyaan keislaman dengan dasar yang kuat</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl text-balance">Nilai-Nilai Kami</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground text-pretty">
              Prinsip-prinsip yang menjadi landasan dalam setiap aktivitas dakwah kami
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Nilai 1 */}
            <Card>
              <CardHeader>
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <BookOpen className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">Berdasarkan Dalil</CardTitle>
                <CardDescription>
                  Setiap konten yang kami sajikan berdasarkan Al-Quran, Hadits shahih, dan pemahaman ulama salafush
                  shalih
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Nilai 2 */}
            <Card>
              <CardHeader>
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Heart className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">Penuh Kasih Sayang</CardTitle>
                <CardDescription>
                  Menyampaikan dakwah dengan penuh kasih sayang, kesabaran, dan hikmah seperti yang diajarkan Rasulullah
                  SAW
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Nilai 3 */}
            <Card>
              <CardHeader>
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Users className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">Inklusif</CardTitle>
                <CardDescription>
                  Terbuka untuk semua kalangan yang ingin belajar Islam, dari pemula hingga yang sudah mahir
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Nilai 4 */}
            <Card>
              <CardHeader>
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Award className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">Berkualitas</CardTitle>
                <CardDescription>
                  Menyajikan konten yang telah melalui riset dan verifikasi dari ustadz-ustadz terpercaya
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Nilai 5 */}
            <Card>
              <CardHeader>
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Target className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">Aplikatif</CardTitle>
                <CardDescription>
                  Fokus pada pengamalan, bukan hanya teori. Membantu umat untuk mengamalkan Islam dalam kehidupan nyata
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Nilai 6 */}
            <Card>
              <CardHeader>
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Eye className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">Transparan</CardTitle>
                <CardDescription>
                  Selalu menyertakan sumber dalil dan referensi agar pembaca dapat memverifikasi sendiri
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-6 text-3xl font-bold text-foreground text-center sm:text-4xl text-balance">
            Perjalanan Kami
          </h2>
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p>
              Dakwah Islam dimulai dengan sebuah visi sederhana: membuat pembelajaran Islam menjadi lebih mudah diakses
              oleh siapa saja, di mana saja, dan kapan saja. Kami percaya bahwa di era digital ini, dakwah harus dapat
              menjangkau umat Muslim dengan cara yang relevan dan efektif.
            </p>
            <p>
              Platform ini dikelola oleh tim yang terdiri dari ustadz-ustadz berpengalaman, sarjana Islam, dan
              profesional teknologi yang memiliki passion yang sama dalam menyebarkan ajaran Islam. Kami berkomitmen
              untuk terus berinovasi dalam menyajikan konten dakwah yang berkualitas.
            </p>
            <p>
              Alhamdulillah, hingga saat ini kami telah melayani ribuan Muslim yang ingin memperdalam ilmu agama mereka.
              Kami terus berupaya untuk meningkatkan kualitas konten dan layanan kami agar dapat memberikan manfaat yang
              lebih besar bagi umat.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <IslamicPattern />
        <div className="container relative mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl text-balance">Mari Belajar Bersama</h2>
            <p className="mb-8 text-lg text-primary-foreground/90 text-pretty">
              Bergabunglah dengan komunitas kami dan mulai perjalanan mempelajari Islam dengan lebih mendalam
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
