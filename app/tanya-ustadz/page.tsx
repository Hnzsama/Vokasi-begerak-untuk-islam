"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { IslamicPattern } from "@/components/islamic-pattern"
import { Mail, User, MessageCircle, CheckCircle } from "lucide-react"

export default function TanyaUstadzPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-stone-50 dark:from-emerald-950/30 dark:via-background dark:to-stone-950/30">
        <IslamicPattern />
        <div className="container relative mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-4 text-4xl font-bold text-foreground sm:text-5xl text-balance">Tanya Ustadz</h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Ada pertanyaan seputar Islam? Ajukan pertanyaan Anda dan dapatkan jawaban dari ustadz kami
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <Card className="overflow-hidden">
            <CardHeader className="bg-primary/5">
              <CardTitle className="text-2xl">Kirim Pertanyaan</CardTitle>
              <CardDescription>
                Isi formulir di bawah ini untuk mengirimkan pertanyaan Anda. Kami akan merespons dalam 1-3 hari kerja.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <CheckCircle className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-foreground">Pertanyaan Terkirim!</h3>
                  <p className="text-muted-foreground">
                    Terima kasih. Pertanyaan Anda akan segera dijawab oleh ustadz kami.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Nama */}
                  <div className="space-y-2">
                    <Label htmlFor="nama" className="text-base">
                      Nama Lengkap <span className="text-destructive">*</span>
                    </Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                      <Input
                        id="nama"
                        name="nama"
                        type="text"
                        placeholder="Masukkan nama lengkap Anda"
                        required
                        className="pl-10"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-base">
                      Email <span className="text-destructive">*</span>
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="nama@email.com"
                        required
                        className="pl-10"
                      />
                    </div>
                  </div>

                  {/* Kategori */}
                  <div className="space-y-2">
                    <Label htmlFor="kategori" className="text-base">
                      Kategori Pertanyaan <span className="text-destructive">*</span>
                    </Label>
                    <Select name="kategori" required>
                      <SelectTrigger id="kategori">
                        <SelectValue placeholder="Pilih kategori pertanyaan" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="aqidah">Aqidah</SelectItem>
                        <SelectItem value="fiqih">Fiqih</SelectItem>
                        <SelectItem value="akhlak">Akhlak</SelectItem>
                        <SelectItem value="sirah">Sirah Nabawiyah</SelectItem>
                        <SelectItem value="muamalah">Muamalah</SelectItem>
                        <SelectItem value="lainnya">Lainnya</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Pertanyaan */}
                  <div className="space-y-2">
                    <Label htmlFor="pertanyaan" className="text-base">
                      Pertanyaan <span className="text-destructive">*</span>
                    </Label>
                    <div className="relative">
                      <MessageCircle className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                      <Textarea
                        id="pertanyaan"
                        name="pertanyaan"
                        placeholder="Tulis pertanyaan Anda dengan jelas dan detail..."
                        required
                        className="min-h-[150px] pl-10 pt-3"
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Jelaskan pertanyaan Anda sejelas mungkin agar kami dapat memberikan jawaban yang tepat.
                    </p>
                  </div>

                  {/* Submit Button */}
                  <Button type="submit" size="lg" className="w-full rounded-xl">
                    Kirim Pertanyaan
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Info Cards */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Waktu Respons</CardTitle>
                <CardDescription>
                  Pertanyaan akan dijawab dalam 1-3 hari kerja oleh ustadz kami yang berpengalaman
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Privasi Terjaga</CardTitle>
                <CardDescription>
                  Identitas Anda akan dijaga kerahasiaannya dan tidak akan dipublikasikan tanpa izin
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
