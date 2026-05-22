import { useState } from "react";
import { CheckCircle, AlertCircle, Phone } from "lucide-react";
import { Link } from "wouter";

/**
 * Premium Barbearia - Eligibility Check Page
 * Verifica se o cliente é elegível para desconto
 */

export default function Verificar() {
  const [telefone, setTelefone] = useState("");
  const [resultado, setResultado] = useState<null | "elegivel" | "nao-elegivel">(null);
  const [loading, setLoading] = useState(false);

  // Simular verificação de elegibilidade
  // Em um cenário real, isso consultaria um banco de dados
  const verificarElegibilidade = async () => {
    if (!telefone) {
      alert("Por favor, insira seu telefone");
      return;
    }

    setLoading(true);
    
    // Simular delay de API
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Simular resultado (50% de chance de ser elegível)
    const isElegivel = Math.random() > 0.5;
    setResultado(isElegivel ? "elegivel" : "nao-elegivel");
    setLoading(false);
  };

  const formatarTelefone = (value: string) => {
    const apenas_numeros = value.replace(/\D/g, "");
    if (apenas_numeros.length <= 2) return apenas_numeros;
    if (apenas_numeros.length <= 7) return `(${apenas_numeros.slice(0, 2)}) ${apenas_numeros.slice(2)}`;
    return `(${apenas_numeros.slice(0, 2)}) ${apenas_numeros.slice(2, 7)}-${apenas_numeros.slice(7, 11)}`;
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
            <Link href="/agendar">
              <button className="btn-gold text-xs sm:text-sm">Agendar</button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="container max-w-2xl">
        <div className="fade-up mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-center text-white">
            Verificar <span className="gradient-text-cyan">Elegibilidade</span>
          </h1>
          <p className="text-center text-gray-400 text-lg">
            Clientes novos podem receber descontos especiais. Verifique se você é elegível.
          </p>
        </div>

        {/* Verification Card */}
        <div className="card-premium fade-up-delay-1 max-w-xl mx-auto">
          <div className="space-y-6">
            <div>
              <label className="block text-white font-semibold mb-3">
                <Phone className="w-4 h-4 inline mr-2 text-[#5EB8B6]" />
                Seu Telefone
              </label>
              <input
                type="text"
                value={telefone}
                onChange={(e) => {
                  setTelefone(formatarTelefone(e.target.value));
                  setResultado(null);
                }}
                placeholder="(69) 99999-9999"
                className="w-full px-4 py-3 rounded-lg bg-[#0A1428] border border-[#1F3A52] text-white placeholder-gray-500 focus:border-[#5EB8B6] focus:outline-none transition-colors text-lg"
              />
            </div>

            <button
              onClick={verificarElegibilidade}
              disabled={loading}
              className="btn-gold w-full disabled:opacity-50"
            >
              {loading ? "Verificando..." : "Verificar Elegibilidade"}
            </button>

            {/* Result Message */}
            {resultado && (
              <div className={`p-6 rounded-lg border-2 ${
                resultado === "elegivel"
                  ? "bg-[#054D9F]/20 border-[#5EB8B6]"
                  : "bg-red-500/10 border-red-500/50"
              }`}>
                <div className="flex items-start gap-4">
                  {resultado === "elegivel" ? (
                    <>
                      <CheckCircle className="w-6 h-6 text-[#5EB8B6] flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="text-xl font-bold text-[#5EB8B6] mb-2">
                          🎉 Parabéns! Você é elegível!
                        </h3>
                        <p className="text-gray-300 mb-4">
                          Você recebeu um desconto especial como cliente novo. Aproveite agora mesmo!
                        </p>
                        <Link href="/agendar">
                          <button className="btn-cyan">
                            Agendar com Desconto
                          </button>
                        </Link>
                      </div>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="text-xl font-bold text-red-500 mb-2">
                          Você não é elegível no momento
                        </h3>
                        <p className="text-gray-300 mb-4">
                          Mas você ainda pode agendar um horário conosco! Agende agora e aproveite nossos serviços premium.
                        </p>
                        <Link href="/agendar">
                          <button className="btn-gold">
                            Agendar Horário
                          </button>
                        </Link>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {[
            {
              icon: "🎁",
              title: "Desconto Especial",
              desc: "Clientes novos recebem até 20% de desconto"
            },
            {
              icon: "⚡",
              title: "Verificação Rápida",
              desc: "Resultado instantâneo em segundos"
            },
            {
              icon: "✨",
              title: "Sem Compromisso",
              desc: "Apenas verifique sua elegibilidade"
            }
          ].map((item, idx) => (
            <div key={idx} className={`card-premium text-center fade-up-delay-${idx + 2}`}>
              <div className="text-4xl mb-3">{item.icon}</div>
              <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-gray-400">{item.desc}</p>
            </div>
          ))}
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
