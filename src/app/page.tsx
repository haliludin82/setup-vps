'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Shield, Server, Zap, Users, Clock, CheckCircle, Star, MessageCircle, Send, Lock, Activity, Database, Cloud, Cpu, Globe } from 'lucide-react'
import Image from 'next/image'

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    service: '',
    notes: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [matrixText, setMatrixText] = useState('')

  useEffect(() => {
    const matrixChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%^&*()_+-=[]{}|;:,.<>?'
    const interval = setInterval(() => {
      let text = ''
      for (let i = 0; i < 50; i++) {
        text += matrixChars.charAt(Math.floor(Math.random() * matrixChars.length))
      }
      setMatrixText(text)
    }, 100)
    return () => clearInterval(interval)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      // Send to API
      const response = await fetch('/api/order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      const result = await response.json()
      
      if (result.success) {
        // Open WhatsApp with pre-filled message
        window.open(result.whatsappUrl, '_blank')
        
        // Reset form
        setFormData({ name: '', email: '', whatsapp: '', service: '', notes: '' })
      } else {
        console.error('Order failed:', result.error)
        // Fallback to direct WhatsApp
        const message = `*Order VPS Service*\n\nName: ${formData.name}\nEmail: ${formData.email}\nWhatsApp: ${formData.whatsapp}\nService: ${formData.service}\nNotes: ${formData.notes}`
        const whatsappUrl = `https://wa.me/6281584294008?text=${encodeURIComponent(message)}`
        window.open(whatsappUrl, '_blank')
        setFormData({ name: '', email: '', whatsapp: '', service: '', notes: '' })
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      // Fallback to direct WhatsApp
      const message = `*Order VPS Service*\n\nName: ${formData.name}\nEmail: ${formData.email}\nWhatsApp: ${formData.whatsapp}\nService: ${formData.service}\nNotes: ${formData.notes}`
      const whatsappUrl = `https://wa.me/6281584294008?text=${encodeURIComponent(message)}`
      window.open(whatsappUrl, '_blank')
      setFormData({ name: '', email: '', whatsapp: '', service: '', notes: '' })
    }
    
    setIsSubmitting(false)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <div className="min-h-screen bg-black text-green-400 overflow-hidden">
      {/* Matrix Background Effect */}
      <div className="fixed inset-0 opacity-10 pointer-events-none">
        <div className="text-green-500 text-xs font-mono leading-none">
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i} className="absolute" style={{ left: `${i * 5}%`, top: `${Math.random() * 100}%` }}>
              {matrixText}
            </div>
          ))}
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-950/20 to-black"></div>
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <div className="mb-8">
            <div className="flex justify-center mb-6">
              <Image 
                src="/logo.png" 
                alt="VPS Cyber Security Logo" 
                width={120} 
                height={120} 
                className="rounded-lg"
              />
            </div>
            <Badge className="bg-green-500/20 text-green-400 border-green-500/50 mb-4">
              <Shield className="w-4 h-4 mr-2" />
              CYBER SECURITY EXPERTS
            </Badge>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
            Jasa Setup & Maintenance VPS Profesional
          </h1>
          <p className="text-xl md:text-2xl text-green-300 mb-8 font-mono">
            Keamanan Terjamin • Performa Maksimal • Monitoring 24/7
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-green-500 hover:bg-green-600 text-black font-bold text-lg px-8 py-4 border-2 border-green-400 shadow-lg shadow-green-500/50"
              onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Server className="w-5 h-5 mr-2" />
              Order Sekarang
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-green-500 text-green-400 hover:bg-green-500 hover:text-black font-bold text-lg px-8 py-4"
              onClick={() => window.open('https://wa.me/6281584294008', '_blank')}
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Chat WhatsApp
            </Button>
          </div>
        </div>
      </section>

      {/* Keunggulan Kami */}
      <section className="py-20 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-950/10 to-green-950/10"></div>
        <div className="relative z-10 max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-green-400">Keunggulan Kami</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Clock, title: 'Support 24/7', desc: 'Via WhatsApp respons cepat' },
              { icon: Shield, title: 'Security Hardening', desc: 'Perlindungan lengkap server' },
              { icon: Zap, title: 'Optimasi Performa', desc: 'Maksimal kecepatan server' },
              { icon: Activity, title: 'Monitoring Real-time', desc: 'Backup berkala otomatis' },
              { icon: Users, title: 'Tim DevOps', desc: 'Berpengalaman & certified' },
              { icon: Database, title: 'Disaster Recovery', desc: 'Solusi backup terpercaya' }
            ].map((feature, index) => (
              <Card key={index} className="bg-gray-900/50 border-green-500/30 backdrop-blur-sm hover:border-green-400/60 transition-all hover:shadow-lg hover:shadow-green-500/20">
                <CardHeader>
                  <feature.icon className="w-12 h-12 text-green-400 mb-4" />
                  <CardTitle className="text-green-400">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-green-300">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Layanan Kami */}
      <section className="py-20 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-l from-green-950/10 to-purple-950/10"></div>
        <div className="relative z-10 max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-green-400">Layanan Kami</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: Server, title: 'Setup VPS Linux/Windows', desc: 'Konfigurasi awal sistem operasi' },
              { icon: Lock, title: 'Firewall + DDoS Protection', desc: 'Keamanan jaringan berlapis' },
              { icon: Cpu, title: 'Server Tuning & Optimization', desc: 'Maksimalkan resource server' },
              { icon: Cloud, title: 'Backup & Disaster Recovery', desc: 'Perlindungan data lengkap' },
              { icon: Globe, title: 'Domain & SSL Setup', desc: 'Konfigurasi domain & HTTPS' },
              { icon: Activity, title: 'Monthly/Annual Maintenance', desc: 'Monitoring & update rutin' }
            ].map((service, index) => (
              <Card key={index} className="bg-gray-900/50 border-green-500/30 backdrop-blur-sm hover:border-green-400/60 transition-all">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <service.icon className="w-8 h-8 text-green-400" />
                    <CardTitle className="text-green-400">{service.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-green-300">{service.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-950/10 to-green-950/10"></div>
        <div className="relative z-10 max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-green-400">Pricing</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Basic',
                price: 'Rp 500K',
                period: '/setup',
                features: [
                  'Setup VPS Basic',
                  'Firewall Configuration',
                  'Basic Security',
                  '1 Month Support',
                  '1 Domain Setup'
                ]
              },
              {
                name: 'Pro',
                price: 'Rp 1.5M',
                period: '/setup',
                features: [
                  'Setup VPS Advanced',
                  'DDoS Protection',
                  'SSL Certificate',
                  '3 Months Support',
                  '5 Domain Setup',
                  'Performance Tuning'
                ],
                popular: true
              },
              {
                name: 'Enterprise',
                price: 'Rp 3M',
                period: '/setup',
                features: [
                  'Setup VPS Enterprise',
                  'Advanced Security',
                  'Backup Solution',
                  '6 Months Support',
                  'Unlimited Domain',
                  '24/7 Monitoring',
                  'Disaster Recovery'
                ]
              }
            ].map((plan, index) => (
              <Card key={index} className={`bg-gray-900/50 border-green-500/30 backdrop-blur-sm hover:border-green-400/60 transition-all ${plan.popular ? 'ring-2 ring-green-400 shadow-lg shadow-green-500/20' : ''}`}>
                <CardHeader className="text-center">
                  {plan.popular && (
                    <Badge className="bg-green-500 text-black mb-2 mx-auto w-fit">POPULAR</Badge>
                  )}
                  <CardTitle className="text-2xl text-green-400">{plan.name}</CardTitle>
                  <div className="text-3xl font-bold text-green-400">
                    {plan.price}
                    <span className="text-lg text-green-300">{plan.period}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-green-300">
                        <CheckCircle className="w-4 h-4 mr-2 text-green-400" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className="w-full bg-green-500 hover:bg-green-600 text-black font-bold"
                    onClick={() => window.open('https://wa.me/6281584294008', '_blank')}
                  >
                    Order via WhatsApp
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Form Booking */}
      <section id="booking" className="py-20 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-green-950/10 to-purple-950/10"></div>
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-green-400">Pesan Sekarang</h2>
          <Card className="bg-gray-900/50 border-green-500/30 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-green-400">Form Booking</CardTitle>
              <CardDescription className="text-green-300">
                Isi form below dan kami akan menghubungi Anda via WhatsApp
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-green-400 mb-2">Nama Lengkap</label>
                  <Input
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="bg-gray-800 border-green-500/30 text-green-400 placeholder-green-600"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-green-400 mb-2">Email</label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="bg-gray-800 border-green-500/30 text-green-400 placeholder-green-600"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-green-400 mb-2">Nomor WhatsApp</label>
                  <Input
                    name="whatsapp"
                    value={formData.whatsapp}
                    onChange={handleInputChange}
                    required
                    className="bg-gray-800 border-green-500/30 text-green-400 placeholder-green-600"
                    placeholder="08123456789"
                  />
                </div>
                <div>
                  <label className="block text-green-400 mb-2">Jenis Layanan</label>
                  <Select value={formData.service} onValueChange={(value) => setFormData({...formData, service: value})}>
                    <SelectTrigger className="bg-gray-800 border-green-500/30 text-green-400">
                      <SelectValue placeholder="Pilih layanan" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-green-500/30">
                      <SelectItem value="basic">Basic Setup</SelectItem>
                      <SelectItem value="pro">Pro Setup</SelectItem>
                      <SelectItem value="enterprise">Enterprise Setup</SelectItem>
                      <SelectItem value="maintenance">Maintenance Service</SelectItem>
                      <SelectItem value="custom">Custom Solution</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-green-400 mb-2">Catatan</label>
                  <Textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    className="bg-gray-800 border-green-500/30 text-green-400 placeholder-green-600"
                    placeholder="Jelaskan kebutuhan Anda..."
                    rows={4}
                  />
                </div>
                <Button 
                  type="submit" 
                  className="w-full bg-green-500 hover:bg-green-600 text-black font-bold py-3"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Send className="w-4 h-4 mr-2 animate-spin" />
                      Mengirim...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Pesan Sekarang
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Testimoni */}
      <section className="py-20 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-l from-purple-950/10 to-green-950/10"></div>
        <div className="relative z-10 max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-green-400">Testimoni Klien</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: 'Tech Startup ID',
                role: 'CEO',
                content: 'Server kami berjalan stabil setelah setup oleh tim ini. Support 24/7 sangat membantu!',
                rating: 5
              },
              {
                name: 'E-Commerce Store',
                role: 'CTO',
                content: 'Keamanan server meningkat drastis. DDoS protection berhasil mengatasi serangan.',
                rating: 5
              },
              {
                name: 'Digital Agency',
                role: 'Lead DevOps',
                content: 'Professional dan fast response. Harga worth it untuk kualitas yang didapat.',
                rating: 5
              }
            ].map((testimonial, index) => (
              <Card key={index} className="bg-gray-900/50 border-green-500/30 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <CardTitle className="text-green-400">{testimonial.name}</CardTitle>
                  <CardDescription className="text-green-300">{testimonial.role}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-green-300 italic">"{testimonial.content}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-green-950/10 to-purple-950/10"></div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-green-400">FAQ</h2>
          <Accordion type="single" collapsible className="space-y-4">
            {[
              {
                question: 'Berapa lama proses setup VPS?',
                answer: 'Setup basic biasanya 1-2 jam, setup advanced 2-4 jam, enterprise 4-8 jam tergantung kompleksitas.'
              },
              {
                question: 'Apakah ada garansi?',
                answer: 'Ya, kami berikan garansi 30 hari untuk setup dan 7 hari money back jika tidak sesuai.'
              },
              {
                question: 'Metode pembayaran apa saja?',
                answer: 'Transfer bank, e-wallet (OVO, Gopay, Dana), dan cryptocurrency untuk enterprise clients.'
              },
              {
                question: 'Apakah support termasuk maintenance?',
                answer: 'Setup termasuk support sesuai paket. Maintenance tersedia terpisah dengan sistem berlangganan.'
              },
              {
                question: 'Bagaimana dengan keamanan data?',
                answer: 'Kami mengikuti standar keamanan internasional, data client dienkripsi dan tidak dibagikan ke pihak ketiga.'
              }
            ].map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-gray-900/50 border-green-500/30 rounded-lg">
                <AccordionTrigger className="text-green-400 hover:text-green-300 px-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-green-300 px-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Contact Final */}
      <section className="py-20 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-950/20 to-green-950/20"></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8 text-green-400">Ready to Secure Your VPS?</h2>
          <p className="text-xl text-green-300 mb-8">
            Hubungi kami sekarang untuk konsultasi gratis dan penawaran terbaik
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button 
              size="lg" 
              className="bg-green-500 hover:bg-green-600 text-black font-bold px-8 py-4"
              onClick={() => window.open('https://wa.me/6281584294008', '_blank')}
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Chat WhatsApp
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-green-500 text-green-400 hover:bg-green-500 hover:text-black font-bold px-8 py-4"
              onClick={() => window.open('mailto:kakakaisar24@gmail.com', '_blank')}
            >
              <Send className="w-5 h-5 mr-2" />
              Email Us
            </Button>
          </div>
          <div className="text-green-300">
            <p>Email: kakakaisar24@gmail.com</p>
            <p>WhatsApp: +62 815-8429-4008</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-green-500/30 bg-black">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-green-400">© 2024 VPS Cyber Security. All rights reserved.</p>
          <p className="text-green-300 text-sm mt-2">Powered by Advanced Cyber Security Solutions</p>
        </div>
      </footer>
    </div>
  )
}