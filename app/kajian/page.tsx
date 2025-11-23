import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { IslamicPattern } from "@/components/islamic-pattern"
import { Calendar, MapPin, Clock, User } from "lucide-react"

const kajianList = [
  {
    id: 1,
    title: "Tafsir Al-Quran Juz 30",
    ustadz: "Ustadz Ahmad Zainuddin, Lc.",
    location: "Masjid Al-Falah, Jakarta Selatan",
    date: "Setiap Senin",
    time: "19:30 - 21:00 WIB",
    description:
      "Kajian rutin membahas tafsir dan makna ayat-ayat Al-Quran juz 30 dengan pembahasan yang mudah dipahami.",
  },
  {
    id: 2,
    title: "Fiqih Muamalah Kontemporer",
    ustadz: "Ustadz Dr. Muhammad Rizki, MA.",
    location: "Islamic Center, Tangerang",
    date: "Setiap Rabu",
    time: "20:00 - 21:30 WIB",
    description:
      "Membahas hukum Islam terkait transaksi dan ekonomi modern seperti e-commerce, cryptocurrency, dan lainnya.",
  },
  {
    id: 3,
    title: "Sirah Nabawiyah: Perjuangan Rasulullah",
    ustadz: "Ustadz Fahmi Abdullah, Lc., MA.",
    location: "Masjid Nurul Iman, Depok",
    date: "Setiap Jumat",
    time: "19:00 - 20:30 WIB",
    description: "Mempelajari perjalanan hidup Rasulullah SAW dari lahir hingga wafat dan hikmah yang dapat diambil.",
  },
  {
    id: 4,
    title: "Hadits Arbain: 40 Hadits Pilihan",
    ustadz: "Ustadz Hasan Basri, Lc.",
    location: "Masjid Raya, Bekasi",
    date: "Setiap Kamis",
    time: "18:30 - 20:00 WIB",
    description:
      "Kajian mendalam tentang 40 hadits pilihan Imam Nawawi yang merangkum ajaran Islam secara komprehensif.",
  },
  {
    id: 5,
    title: "Akhlak dan Tasawuf",
    ustadz: "Ustadz Syafiq Rahman, MA.",
    location: "Pesantren Al-Hikmah, Bogor",
    date: "Setiap Sabtu",
    time: "15:00 - 17:00 WIB",
    description:
      "Membahas akhlak mulia dan pembersihan hati menurut ajaran tasawuf yang sesuai dengan Al-Quran dan Sunnah.",
  },
  {
    id: 6,
    title: "Aqidah Ahlussunnah Wal Jamaah",
    ustadz: "Ustadz Dr. Abdurrahman Hakim, Lc., MA.",
    location: "Masjid Agung, Jakarta Pusat",
    date: "Setiap Minggu",
    time: "08:00 - 09:30 WIB",
    description: "Kajian aqidah yang lurus sesuai pemahaman salafush shalih untuk memperkuat iman dan keyakinan.",
  },
]

export default function KajianPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-stone-50 dark:from-emerald-950/30 dark:via-background dark:to-stone-950/30">
        <IslamicPattern />
        <div className="container relative mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-4 text-4xl font-bold text-foreground sm:text-5xl text-balance">Jadwal Kajian Rutin</h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Ikuti kajian rutin dengan ustadz-ustadz terpercaya untuk memperdalam ilmu agama Islam
            </p>
          </div>
        </div>
      </section>

      {/* Kajian List Section */}
      <section className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6">
          {kajianList.map((kajian) => (
            <Card key={kajian.id} className="group transition-all hover:shadow-lg hover:border-primary/50">
              <CardHeader>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex-1">
                    <CardTitle className="mb-2 text-2xl group-hover:text-primary transition-colors">
                      {kajian.title}
                    </CardTitle>
                    <CardDescription className="text-base">{kajian.description}</CardDescription>
                  </div>
                  <Button variant="outline" className="shrink-0 rounded-xl sm:self-start bg-transparent">
                    Daftar Hadir
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="flex items-start gap-2">
                    <User className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Pembicara</p>
                      <p className="text-sm font-medium">{kajian.ustadz}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Lokasi</p>
                      <p className="text-sm font-medium">{kajian.location}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Jadwal</p>
                      <p className="text-sm font-medium">{kajian.date}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Waktu</p>
                      <p className="text-sm font-medium">{kajian.time}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <Card className="overflow-hidden border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Ingin Mengadakan Kajian?</CardTitle>
            <CardDescription>
              Hubungi kami untuk informasi lebih lanjut tentang penyelenggaraan kajian di lokasi Anda
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Button size="lg" className="rounded-xl">
              Hubungi Kami
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
