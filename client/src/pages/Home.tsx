import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Scissors, Sparkles, Wind, Heart, MapPin, Phone } from "lucide-react";
import { Link } from "wouter";

/**
 * Premium Barbearia - Landing Page
 * Design: Luxury barbershop with dark theme, navy blue, cyan, and bright blue accents
 * Typography: Sora (global)
 * Animations: Fade-up effects, hover states with smooth transitions
 */

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1428] via-[#0D1F3C] to-[#0A1428]">
      {/* Navigation Bar */}
      <nav className="fixed top-0 w-full z-50 bg-[#0A1428]/95 backdrop-blur-md border-b border-[#1F3A52]">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
              <img src="/premium-barbearia/NOVALOGO-P_REMIUMBARBEARIA_146475d2.png" alt="Premium Barbearia" className="w-10 h-10 rounded-lg" />
            <span className="text-xl font-bold text-white hidden sm:inline">Premium Barbearia</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/agendar">
              <button className="btn-gold text-xs sm:text-sm">Agendar</button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 right-0 w-96 h-96 bg-[#5EB8B6] rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#054D9F] rounded-full blur-3xl"></div>
        </div>

        <div className="container relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div className="fade-up">
              <div className="badge-cyan mb-4 w-fit">
                ✨ Excelência em Grooming
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white leading-tight">
                Estilo <span className="gradient-text-gold">Premium</span>
              </h1>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                A experiência Premium que você merece, agora mais próximo de você! Localizada no coração da Zona Leste.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/agendar">
                  <button className="btn-gold w-full sm:w-auto pulse-glow">
                    Agendar Agora
                  </button>
                </Link>
                <button className="btn-outline w-full sm:w-auto">
                  Saiba Mais
                </button>
              </div>
            </div>

            {/* Hero Image */}
            <div className="fade-up-delay-1 relative">
            <div className="relative rounded-2xl overflow-hidden border border-[#1F3A52] shadow-2xl">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663638563269/BSYSgmxEtBtXQ4kBLjHcnW/hero-barbearia-hkjEHScf5K4aBRcvYbwNy2.webp"
                alt="Premium Barbershop"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1428] via-transparent to-transparent opacity-40"></div>
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-[#0D1F3C]/50">
        <div className="container">
          <div className="text-center mb-16 fade-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              Nossos <span className="gradient-text-cyan">Serviços</span>
            </h2>
            <div className="divider-gold mb-4"></div>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Oferecemos uma experiência completa, com profissionais altamente treinados.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Scissors,
                title: "Corte Clássico",
                desc: "Linhas afiadas, estilo atemporal",
                delay: "fade-up-delay-1"
              },
              {
                icon: Wind,
                title: "Barboterapia",
                desc: "Precisão, limpeza, refinamento",
                delay: "fade-up-delay-2"
              },
              {
                icon: Sparkles,
                title: "Personalização",
                desc: "Visagismo aplicado ao corte",
                delay: "fade-up-delay-3"
              },
              {
                icon: Heart,
                title: "Cuidado Continuo",
                desc: "Produtos certos para muntenção",
                delay: "fade-up-delay-4"
              }
            ].map((service, idx) => (
              <div key={idx} className={`card-premium ${service.delay}`}>
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#0586D9] to-[#054D9F] flex items-center justify-center mb-4">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-sm text-gray-400">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16 fade-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              Por que escolher a <span className="gradient-text-gold">Premium</span>?
            </h2>
            <div className="divider-cyan mb-4"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Experiência á cima de tudo!",
                desc: "Seus sentidos merecem o melhor, nós oferecemos!",
                icon: "👨‍💼"
              },
              {
                title: "Ambiente Premium",
                desc: "Espaço sofisticado e aconchegante para uma experiência inesquecível",
                icon: "✨"
              },
              {
                title: "Produtos Certos",
                desc: "Utilizamos apenas os produtos que fazem sentido para o seu tipo de cabelo e barba.",
                icon: "🧴"
              }
            ].map((item, idx) => (
              <div key={idx} className={`card-premium fade-up-delay-${idx + 1}`}>
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* First Cut Gift Card Program */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16 fade-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              Presente para o seu<span className="gradient-text-gold"> primeiro Corte</span>
            </h2>
            <div className="divider-gold mb-4"></div>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Ganhe R$ 20 de desconto no seu primeiro corte. Clientes novos são automaticamente elegíveis!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="fade-up-delay-1">
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0586D9] to-[#1B9FE8] flex items-center justify-center flex-shrink-0">
                    <span className="text-xl font-bold text-white">1</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Insira seu telefone</h3>
                    <p className="text-gray-400">Digite seu número de celular para verificação</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0586D9] to-[#054D9F] flex items-center justify-center flex-shrink-0">
                    <span className="text-xl font-bold text-white">2</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Verificamos se é novo</h3>
                    <p className="text-gray-400">Confirmamos se você é cliente novo ou já nos visitou</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0586D9] to-[#1B9FE8] flex items-center justify-center flex-shrink-0">
                    <span className="text-xl font-bold text-white">3</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Receba seu desconto</h3>
                    <p className="text-gray-400">R$ 20 de desconto no seu primeiro corte</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="fade-up-delay-2">
              <div className="card-premium">
                <h3 className="text-2xl font-bold text-white mb-6">Verificar elegibilidade</h3>
                <div className="space-y-4">
                  <input
                    type="tel"
                    placeholder="(69) 99999-9999"
                    className="w-full px-4 py-3 rounded-lg bg-[#0A1428] border border-[#1F3A52] text-white placeholder-gray-500 focus:border-[#5EB8B6] focus:outline-none transition-colors"
                  />
                  <button className="btn-gold w-full">
                    Verificar Desconto
                  </button>
                  <p className="text-xs text-gray-500 text-center">
                    Clientes novos recebem automaticamente R$ 20 de desconto
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-[#0D1F3C]/50">
        <div className="container">
          <div className="text-center mb-16 fade-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              O que nossos clientes <span className="gradient-text-cyan">dizem</span>
            </h2>
            <div className="divider-gold mb-4"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Carlos Silva",
                text: "Melhor barbearia que já visitei. Profissionais incríveis e ambiente impecável!",
                rating: "⭐⭐⭐⭐⭐"
              },
              {
                name: "João Santos",
                text: "Voltei várias vezes. A qualidade é consistente e o atendimento é excelente.",
                rating: "⭐⭐⭐⭐⭐"
              },
              {
                name: "Pedro Oliveira",
                text: "Vale cada centavo investido. Saio sempre com estilo e confiança.",
                rating: "⭐⭐⭐⭐⭐"
              }
            ].map((testimonial, idx) => (
              <div key={idx} className={`card-premium fade-up-delay-${idx + 1}`}>
                <p className="text-gray-300 mb-4 italic">"{testimonial.text}"</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white">{testimonial.name}</span>
                  <span className="text-sm">{testimonial.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#054D9F]/20 via-[#5EB8B6]/10 to-[#054D9F]/20 border-y border-[#1F3A52]">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center fade-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              Pronto para sua <span className="gradient-text-gold">transformação</span>?
            </h2>
            <p className="text-gray-400 mb-8">
              Agende seu corte agora e experimente a diferença da Premium Barbearia.
            </p>
            <Link href="/agendar">
              <button className="btn-gold">
                Agendar Agora
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0A1428] border-t border-[#1F3A52] py-16">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
            <div className="flex items-center gap-2 mb-4">
              <img src="/premium-barbearia/NOVALOGO-P_REMIUMBARBEARIA_146475d2.png" alt="Premium Barbearia" className="w-10 h-10 rounded-lg" />
              <span className="text-xl font-bold text-white hidden sm:inline">Premium</span>
            </div>
              <p className="text-gray-400 text-sm">
                A melhor experiência de grooming em Porto Velho.
              </p>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Links Rápidos</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-[#0586D9] transition-colors text-sm">Serviços</a></li>
                <li><a href="#" className="text-gray-400 hover:text-[#0586D9] transition-colors text-sm">Sobre</a></li>
                <li><a href="#" className="text-gray-400 hover:text-[#0586D9] transition-colors text-sm">Contato</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Contato</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <Phone className="w-4 h-4 text-[#0586D9]" />
                  <a href="tel:+5569992514387">(69) 99251-4387</a>
                </div>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <MapPin className="w-4 h-4 text-[#0586D9]" />
                  <span>Porto Velho, RO</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Horário</h4>
              <div className="space-y-2 text-gray-400 text-sm">
                <p>Seg-Sáb: 09:00 - 20:00</p>
                <p>Dom: 09:00 - 15:00</p>
                <p>Domingo: Fechado</p>
              </div>
            </div>
          </div>

          <div className="border-t border-[#1F3A52] pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-500 text-sm">
                © 2026 Premium Barbearia. Todos os direitos reservados.
              </p>
              <div className="flex gap-6 mt-4 md:mt-0">
                <a href="#" className="text-gray-400 hover:text-[#0586D9] transition-colors">
                  Instagram
                </a>
                <a href="#" className="text-gray-400 hover:text-[#0586D9] transition-colors">
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
