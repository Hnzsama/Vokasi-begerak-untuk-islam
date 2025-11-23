import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { IslamicPattern } from "@/components/islamic-pattern"

const doaList = [
  {
    id: "1",
    title: "Doa Bangun Tidur",
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
    latin: "Alhamdulillahil-ladzi ahyana ba'da ma amatana wa ilaihin-nusyur",
    translation:
      "Segala puji bagi Allah yang telah menghidupkan kami setelah mematikan kami dan kepada-Nya kami akan kembali.",
  },
  {
    id: "2",
    title: "Doa Sebelum Makan",
    arabic: "بِسْمِ اللَّهِ وَعَلَى بَرَكَةِ اللَّهِ",
    latin: "Bismillahi wa 'ala barakatillah",
    translation: "Dengan menyebut nama Allah dan atas berkah Allah.",
  },
  {
    id: "3",
    title: "Doa Sesudah Makan",
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ",
    latin: "Alhamdulillahil-ladzi ath'amana wa saqana wa ja'alana muslimin",
    translation:
      "Segala puji bagi Allah yang telah memberi kami makan dan minum serta menjadikan kami orang-orang Muslim.",
  },
  {
    id: "4",
    title: "Doa Keluar Rumah",
    arabic: "بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ، لاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللَّهِ",
    latin: "Bismillah, tawakkaltu 'alallah, la hawla wa la quwwata illa billah",
    translation:
      "Dengan nama Allah, aku bertawakal kepada Allah, tiada daya dan kekuatan kecuali dengan pertolongan Allah.",
  },
  {
    id: "5",
    title: "Doa Masuk Rumah",
    arabic: "بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا",
    latin: "Bismillahi walajna, wa bismillahi kharajna, wa 'alallahi rabbina tawakkalna",
    translation:
      "Dengan nama Allah kami masuk, dengan nama Allah kami keluar, dan kepada Allah Tuhan kami, kami bertawakal.",
  },
  {
    id: "6",
    title: "Doa Sebelum Tidur",
    arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
    latin: "Bismika Allahumma amutu wa ahya",
    translation: "Dengan nama-Mu ya Allah, aku mati dan aku hidup.",
  },
  {
    id: "7",
    title: "Doa Masuk Masjid",
    arabic: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
    latin: "Allahumma iftah li abwaba rahmatik",
    translation: "Ya Allah, bukakanlah untukku pintu-pintu rahmat-Mu.",
  },
  {
    id: "8",
    title: "Doa Keluar Masjid",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ",
    latin: "Allahumma inni as-aluka min fadhlika",
    translation: "Ya Allah, sesungguhnya aku mohon kepada-Mu dari karunia-Mu.",
  },
  {
    id: "9",
    title: "Doa Naik Kendaraan",
    arabic: "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ",
    latin: "Subhanalladzii sakhkhara lana hadza wa ma kunna lahu muqrinin. Wa inna ila rabbina lamunqalibun",
    translation:
      "Maha Suci Allah yang telah menundukkan semua ini bagi kami padahal kami sebelumnya tidak mampu menguasainya, dan sesungguhnya kami akan kembali kepada Tuhan kami.",
  },
  {
    id: "10",
    title: "Doa Bepergian",
    arabic: "اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى، وَمِنَ الْعَمَلِ مَا تَرْضَى",
    latin: "Allahumma inna nas-aluka fii safarina hadzal birra wat-taqwa, wa minal 'amali ma tardha",
    translation:
      "Ya Allah, sesungguhnya kami memohon kepada-Mu dalam perjalanan kami ini kebaikan dan ketakwaan, serta amalan yang Engkau ridhai.",
  },
]

const dzikirList = [
  {
    id: "11",
    title: "Tasbih",
    arabic: "سُبْحَانَ اللَّهِ",
    latin: "Subhanallah",
    translation: "Maha Suci Allah",
    count: "33x setelah shalat",
  },
  {
    id: "12",
    title: "Tahmid",
    arabic: "الْحَمْدُ لِلَّهِ",
    latin: "Alhamdulillah",
    translation: "Segala puji bagi Allah",
    count: "33x setelah shalat",
  },
  {
    id: "13",
    title: "Takbir",
    arabic: "اللَّهُ أَكْبَرُ",
    latin: "Allahu Akbar",
    translation: "Allah Maha Besar",
    count: "34x setelah shalat",
  },
  {
    id: "14",
    title: "Tahlil",
    arabic: "لَا إِلَهَ إِلَّا اللَّهُ",
    latin: "La ilaha illallah",
    translation: "Tiada Tuhan selain Allah",
    count: "Dianjurkan dibaca setiap saat",
  },
]

export default function DoaPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-stone-50 dark:from-emerald-950/30 dark:via-background dark:to-stone-950/30">
        <IslamicPattern />
        <div className="container relative mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-4 text-4xl font-bold text-foreground sm:text-5xl text-balance">Doa & Dzikir Harian</h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Kumpulan doa dan dzikir untuk menemani aktivitas sehari-hari sesuai dengan sunnah Rasulullah SAW
            </p>
          </div>
        </div>
      </section>

      {/* Doa Section */}
      <section className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="mb-2 text-3xl font-bold text-foreground">Doa Harian</h2>
          <p className="text-muted-foreground">Doa-doa pilihan untuk berbagai aktivitas sehari-hari</p>
        </div>

        <Card className="overflow-hidden">
          <CardContent className="p-6">
            <Accordion type="single" collapsible className="w-full">
              {doaList.map((doa) => (
                <AccordionItem key={doa.id} value={doa.id}>
                  <AccordionTrigger className="text-left text-lg font-semibold hover:text-primary">
                    {doa.title}
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-4 pt-2">
                      {/* Arabic */}
                      <div>
                        <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">Arab</p>
                        <p className="text-2xl leading-loose text-primary sm:text-3xl" dir="rtl">
                          {doa.arabic}
                        </p>
                      </div>

                      {/* Latin */}
                      <div>
                        <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">Latin</p>
                        <p className="text-base italic leading-relaxed text-foreground">{doa.latin}</p>
                      </div>

                      {/* Translation */}
                      <div>
                        <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                          Artinya
                        </p>
                        <p className="text-base leading-relaxed text-foreground">{doa.translation}</p>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </section>

      {/* Dzikir Section */}
      <section className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="mb-2 text-3xl font-bold text-foreground">Dzikir Pilihan</h2>
          <p className="text-muted-foreground">Dzikir-dzikir yang dianjurkan untuk diamalkan</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {dzikirList.map((dzikir) => (
            <Card key={dzikir.id} className="overflow-hidden">
              <CardHeader className="bg-primary/5">
                <CardTitle className="text-xl">{dzikir.title}</CardTitle>
                <CardDescription>{dzikir.count}</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {/* Arabic */}
                  <div>
                    <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">Arab</p>
                    <p className="text-3xl leading-loose text-primary sm:text-4xl" dir="rtl">
                      {dzikir.arabic}
                    </p>
                  </div>

                  {/* Latin */}
                  <div>
                    <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">Latin</p>
                    <p className="text-base italic leading-relaxed text-foreground">{dzikir.latin}</p>
                  </div>

                  {/* Translation */}
                  <div>
                    <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">Artinya</p>
                    <p className="text-base leading-relaxed text-foreground">{dzikir.translation}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}
