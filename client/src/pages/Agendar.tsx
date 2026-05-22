import { useState } from "react";
import { Calendar, Phone, User, MessageCircle } from "lucide-react";
import { Link } from "wouter";

/**
 * Premium Barbearia - Scheduling Page
 * Agendamento via WhatsApp com formulário intuitivo
 */

const WHATSAPP_NUMBER = "5569992514387";

export default function Agendar() {
  const [formData, setFormData] = useState({
    nome: "",
    telefone: "",
    servico: "corte-classico",
    indicador: "",
  });
  const [loading, setLoading] = useState(false);

  const servicos = [
    { id: "corte-classico", nome: "Corte Clássico", preco: "R$ 80" },
    { id: "barba-premium", nome: "Barba Premium", preco: "R$ 60" },
    { id: "hot-towel", nome: "Hot Towel Shave", preco: "R$ 100" },
    { id: "hair-styling", nome: "Hair Styling", preco: "R$ 70" },
    { id: "combo", nome: "Combo (Corte + Barba)", preco: "R$ 130" },
  ];

  const formatarTelefone = (value: string) => {
    const apenas_numeros = value.replace(/\D/g, "");
    if (apenas_numeros.length <= 2) return apenas_numeros;
    if (apenas_numeros.length <= 7) return `(${apenas_numeros.slice(0, 2)}) ${apenas_numeros.slice(2)}`;
    return `(${apenas_numeros.slice(0, 2)}) ${apenas_numeros.slice(2, 7)}-${apenas_numeros.slice(7, 11)}`;
  };

  const gerarMensagemWhatsApp = () => {
    if (!formData.nome || !formData.telefone) {
      alert("Por favor, preencha seu nome e telefone");
      return;
    }

    const servico = servicos.find(s => s.id === formData.servico);
    let mensagem = `Olá! Gostaria de agendar um horário na Premium Barbearia.\n\n`;
    mensagem += `*Dados do Cliente:*\n`;
    mensagem += `Nome: ${formData.nome}\n`;
    mensagem += `Telefone: ${formData.telefone}\n`;
    mensagem += `Serviço: ${servico?.nome}\n`;
    
    if (formData.indicador) {
      mensagem += `Indicador: ${formData.indicador}\n`;
    }
    
    mensagem += `\nPor favor, confirme a disponibilidade.`;

    const urlWhatsApp = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;
    window.open(urlWhatsApp, "_blank");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1428] via-[#0D1F3C] to-[#0A1428] pt-32 pb-20">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#0A1428]/95 backdrop-blur-md border-b border-[#1F3A52]">
        <div className="container flex items-center justify-between py-4">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <img src="/premium-barbearia/NOVALOGO-P_REMIUMBARBEARIA_146475d2.png" alt="Premium Barbearia" className="w-10 h-10 rounded-lg" />
              <span className="text-xl font-bold text-white hidden sm:inline">Premium</span>
            </div>
          </Link>
          <div className="flex items-center gap-4">
          </div>
        </div>
      </nav>

      <div className="container max-w-3xl">
        <div className="fade-up mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-center text-white">
            Agendar <span className="gradient-text-gold">Horário</span>
          </h1>
          <p className="text-center text-gray-400 text-lg">
            Preencha o formulário abaixo e envie via WhatsApp
          </p>
        </div>

        {/* Scheduling Form */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Form */}
          <div className="md:col-span-2 fade-up-delay-1">
            <div className="card-premium">
              <div className="space-y-6">
                {/* Nome */}
                <div>
                  <label className="block text-white font-semibold mb-3">
                    <User className="w-4 h-4 inline mr-2 text-[#5EB8B6]" />
                    Seu Nome
                  </label>
                  <input
                    type="text"
                    value={formData.nome}
                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                    placeholder="João Silva"
                    className="w-full px-4 py-3 rounded-lg bg-[#0A1428] border border-[#1F3A52] text-white placeholder-gray-500 focus:border-[#5EB8B6] focus:outline-none transition-colors"
                  />
                </div>

                {/* Telefone */}
                <div>
                  <label className="block text-white font-semibold mb-3">
                    <Phone className="w-4 h-4 inline mr-2 text-[#5EB8B6]" />
                    Seu Telefone
                  </label>
                  <input
                    type="text"
                    value={formData.telefone}
                    onChange={(e) => setFormData({ ...formData, telefone: formatarTelefone(e.target.value) })}
                    placeholder="(69) 99999-9999"
                    className="w-full px-4 py-3 rounded-lg bg-[#0A1428] border border-[#1F3A52] text-white placeholder-gray-500 focus:border-[#5EB8B6] focus:outline-none transition-colors"
                  />
                </div>

                {/* Serviço */}
                <div>
                  <label className="block text-white font-semibold mb-3">
                    <Calendar className="w-4 h-4 inline mr-2 text-[#5EB8B6]" />
                    Serviço Desejado
                  </label>
                  <select
                    value={formData.servico}
                    onChange={(e) => setFormData({ ...formData, servico: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-[#0A1428] border border-[#1F3A52] text-white focus:border-[#5EB8B6] focus:outline-none transition-colors"
                  >
                    {servicos.map(s => (
                      <option key={s.id} value={s.id}>
                        {s.nome} - {s.preco}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Indicador (Opcional) */}
                <div>
                  <label className="block text-white font-semibold mb-3">
                    Indicador (Opcional)
                  </label>
                  <input
                    type="text"
                    value={formData.indicador}
                    onChange={(e) => setFormData({ ...formData, indicador: e.target.value })}
                    placeholder="Nome de quem indicou"
                    className="w-full px-4 py-3 rounded-lg bg-[#0A1428] border border-[#1F3A52] text-white placeholder-gray-500 focus:border-[#5EB8B6] focus:outline-none transition-colors"
                  />
                </div>

                {/* Submit Button */}
                <button
                  onClick={gerarMensagemWhatsApp}
                  className="btn-gold w-full flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  Enviar via WhatsApp
                </button>
              </div>
            </div>
          </div>

          {/* Info Sidebar */}
          <div className="fade-up-delay-2">
            <div className="card-premium mb-6">
              <h3 className="text-xl font-bold text-white mb-4">Informações</h3>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-[#0586D9] font-semibold mb-1">📞 Telefone</p>
                  <a href="tel:+5569992514387" className="text-gray-400 hover:text-[#0586D9] transition-colors">
                    (69) 99251-4387
                  </a>
                </div>
                <div>
                  <p className="text-[#0586D9] font-semibold mb-1">📅 Horário</p>
                  <p className="text-gray-400">
                    Seg-Sex: 09:00 - 19:00<br/>
                    Sábado: 09:00 - 17:00
                  </p>
                </div>
                <div>
                  <p className="text-[#0586D9] font-semibold mb-1">📍 Localização</p>
                  <p className="text-gray-400">
                    Porto Velho, RO
                  </p>
                </div>
              </div>
            </div>

            <div className="card-premium">
              <h3 className="text-xl font-bold text-white mb-4">Dicas</h3>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex gap-2">
                  <span className="text-[#0586D9]">✓</span>
                  <span>Responda rapidamente ao WhatsApp</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-[#0586D9]">✓</span>
                  <span>Chegue 10 min antes do horário</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-[#0586D9]">✓</span>
                  <span>Indique amigos e ganhe desconto</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            Nossos <span className="gradient-text-cyan">Serviços</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
            {servicos.map((servico, idx) => (
              <div
                key={servico.id}
                onClick={() => setFormData({ ...formData, servico: servico.id })}
                className={`card-premium cursor-pointer text-center fade-up-delay-${Math.min(idx + 1, 4)} ${
                  formData.servico === servico.id ? "border-[#0586D9]" : ""
                }`}
              >
                <p className="text-white font-bold mb-2">{servico.nome}</p>
                    <p className="text-[#0586D9] font-bold">{servico.preco}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Back Link */}
        <div className="text-center mt-12 fade-up">
          <Link href="/">
            <button className="btn-outline">
              ← Voltar para Home
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
