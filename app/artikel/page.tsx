"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { IslamicPattern } from "@/components/islamic-pattern"
import { Calendar, Clock, Tag } from "lucide-react"

const categories = ["Semua", "Aqidah", "Fiqih", "Akhlak", "Sirah"]

const articles = [
  {
    id: 1,
    title: "Memahami Rukun Iman dalam Kehidupan Sehari-hari",
    excerpt:
      "Rukun iman adalah fondasi utama dalam beragama Islam. Mari kita pelajari bagaimana mengamalkan rukun iman dalam keseharian kita.",
    category: "Aqidah",
    date: "15 Januari 2024",
    readTime: "5 menit",
  },
  {
    id: 2,
    title: "Tata Cara Wudhu yang Benar Sesuai Sunnah",
    excerpt:
      "Wudhu merupakan syarat sahnya shalat. Pelajari tata cara wudhu yang benar sesuai dengan sunnah Rasulullah SAW.",
    category: "Fiqih",
    date: "14 Januari 2024",
    readTime: "7 menit",
  },
  {
    id: 3,
    title: "Pentingnya Akhlak Mulia kepada Orang Tua",
    excerpt:
      "Islam sangat menekankan pentingnya berbakti kepada orang tua. Ketahui keutamaan dan cara menghormati orang tua dalam Islam.",
    category: "Akhlak",
    date: "13 Januari 2024",
    readTime: "6 menit",
  },
  {
    id: 4,
    title: "Perjuangan Rasulullah SAW di Makkah",
    excerpt:
      "Pelajari kisah perjuangan Nabi Muhammad SAW dalam menyebarkan Islam di Makkah dan hikmah yang dapat kita petik.",
    category: "Sirah",
    date: "12 Januari 2024",
    readTime: "10 menit",
  },
  {
    id: 5,
    title: "Mengenal Asmaul Husna: 99 Nama Allah",
    excerpt:
      "Asmaul Husna adalah nama-nama Allah yang indah. Mari kita pelajari makna dan hikmah di balik nama-nama Allah.",
    category: "Aqidah",
    date: "11 Januari 2024",
    readTime: "8 menit",
  },
  {
    id: 6,
    title: "Hukum Zakat dan Cara Menghitungnya",
    excerpt:
      "Zakat adalah salah satu rukun Islam. Pelajari hukum, nisab, dan cara menghitung zakat mal dan zakat fitrah.",
    category: "Fiqih",
    date: "10 Januari 2024",
    readTime: "9 menit",
  },
  {
    id: 7,
    title: "Kejujuran: Akhlak Terpuji dalam Islam",
    excerpt:
      "Kejujuran adalah salah satu sifat mulia yang diteladani Rasulullah. Mari kita pelajari pentingnya kejujuran dalam Islam.",
    category: "Akhlak",
    date: "9 Januari 2024",
    readTime: "5 menit",
  },
  {
    id: 8,
    title: "Hijrah Nabi Muhammad ke Madinah",
    excerpt:
      "Peristiwa hijrah merupakan titik balik perkembangan Islam. Ketahui peristiwa penting dalam sejarah hijrah Rasulullah.",
    category: "Sirah",
    date: "8 Januari 2024",
    readTime: "12 menit",
  },
]

export default function ArtikelPage() {
  const [selectedCategory, setSelectedCategory] = useState("Semua")

  const filteredArticles =
    selectedCategory === "Semua" ? articles : articles.filter((article) => article.category === selectedCategory)

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-stone-50 dark:from-emerald-950/30 dark:via-background dark:to-stone-950/30">
        <IslamicPattern />
        <div className="container relative mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-4 text-4xl font-bold text-foreground sm:text-5xl text-balance">Artikel Islami</h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Pelajari Islam melalui artikel-artikel pilihan seputar aqidah, fiqih, akhlak, dan sirah nabawiyah
            </p>
          </div>
        </div>
      </section>

      {/* Articles Section */}
      <section className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Category Filters */}
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-muted-foreground">Filter:</span>
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className="rounded-full"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => (
            <Card
              key={article.id}
              className="group flex h-full flex-col transition-all hover:shadow-lg hover:border-primary/50 cursor-pointer"
            >
              <CardHeader>
                <div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Tag className="h-3 w-3" />
                    <span className="rounded-full bg-primary/10 px-2 py-0.5 text-primary font-medium">
                      {article.category}
                    </span>
                  </div>
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors line-clamp-2">
                  {article.title}
                </CardTitle>
                <CardDescription className="line-clamp-3">{article.excerpt}</CardDescription>
              </CardHeader>
              <CardContent className="mt-auto">
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <span>{article.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>{article.readTime}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More Button */}
        <div className="mt-12 text-center">
          <Button variant="outline" size="lg" className="rounded-xl bg-transparent">
            Muat Lebih Banyak Artikel
          </Button>
        </div>
      </section>
    </div>
  )
}
