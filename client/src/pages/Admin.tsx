import { useState, useEffect } from "react";
import { Link } from "wouter";
import {
  Plus,
  Trash2,
  Check,
  X,
  LogOut,
  Loader,
  Calendar as CalendarIcon,
  Users,
  History,
  ChevronLeft,
  ChevronRight,
  Menu,
  User,
} from "lucide-react";
import { useSupabase } from "@/contexts/SupabaseContext";
import { supabase, Cliente, Agendamento, Servico, Profissional } from "@/lib/supabase";
import { CalendarProfissional } from "@/components/CalendarProfissional";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale/pt-BR";

/**
 * Premium Barbearia - Admin Panel with Supabase Integration
 * Features: Sidebar Navigation, Calendar View, Appointment Management, Professional Management
 */

type TabType = "agenda" | "clientes" | "historico" | "profissionais";

interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  resource: {
    agendamento: Agendamento;
    cliente?: Cliente;
    servico?: Servico;
    profissional?: Profissional;
  };
}

export default function Admin() {
  const { session, loading: authLoading, signInWithOtp, signOut } = useSupabase();
  const [email, setEmail] = useState("");
  const [authLoading2, setAuthLoading] = useState(false);

  const [customers, setCustomers] = useState<Cliente[]>([]);
  const [appointments, setAppointments] = useState<Agendamento[]>([]);
  const [services, setServices] = useState<Servico[]>([]);
  const [profissionais, setProfissionais] = useState<Profissional[]>([]);
  const [loading, setLoading] = useState(true);

  const [activeTab, setActiveTab] = useState<TabType>("agenda");
  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ telefone: "", nome: "", email: "" });

  const [showProfissionalForm, setShowProfissionalForm] = useState(false);
  const [profissionalFormData, setProfissionalFormData] = useState({
    nome: "",
    email: "",
    telefone: "",
    foto_url: "",
    especialidades: "",
  });

  const [selectedAppointment, setSelectedAppointment] = useState<CalendarEvent | null>(null);
  const [showAppointmentModal, setShowAppointmentModal] = useState(false);
  const [appointmentFormData, setAppointmentFormData] = useState({
    cliente_id: "",
    servico_id: "",
    profissional_id: "",
    data_hora: "",
    status: "pendente",
    forma_pagamento: "dinheiro",
    notas: "",
  });

  // Carregar dados do Supabase
  useEffect(() => {
    if (!session) return;

    const loadData = async () => {
      try {
        setLoading(true);

        const { data: clientesData, error: clientesError } = await supabase
          .from("clientes")
          .select("*")
          .order("created_at", { ascending: false });

        if (clientesError) throw clientesError;
        setCustomers(clientesData || []);

        const { data: agendamentosData, error: agendamentosError } = await supabase
          .from("agendamentos")
          .select("*")
          .order("data_hora", { ascending: false });

        if (agendamentosError) throw agendamentosError;
        setAppointments(agendamentosData || []);

        const { data: servicosData, error: servicosError } = await supabase
          .from("servicos")
          .select("*")
          .order("nome", { ascending: true });

        if (servicosError) throw servicosError;
        setServices(servicosData || []);

        const { data: profissionaisData, error: profissionaisError } = await supabase
          .from("profissionais")
          .select("*")
          .order("nome", { ascending: true });

        if (profissionaisError) throw profissionaisError;
        setProfissionais(profissionaisData || []);
      } catch (error) {
        console.error("Erro ao carregar dados:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();

    const subscription = supabase
      .channel("public:agendamentos")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "agendamentos" },
        () => loadData()
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [session]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setAuthLoading(true);
      await signInWithOtp(email);
      alert("Link de acesso enviado para seu email!");
    } catch (error) {
      console.error("Erro ao fazer login:", error);
      alert("Erro ao fazer login. Tente novamente.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleAddCustomer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.telefone || !formData.nome) {
      alert("Preencha todos os campos obrigatórios");
      return;
    }

    try {
      const { error } = await supabase.from("clientes").insert([
        {
          telefone: formData.telefone,
          nome: formData.nome,
          email: formData.email || null,
        },
      ]);

      if (error) throw error;

      setFormData({ telefone: "", nome: "", email: "" });
      setShowForm(false);
    } catch (error) {
      console.error("Erro ao adicionar cliente:", error);
      alert("Erro ao adicionar cliente");
    }
  };

  const handleDeleteCustomer = async (id: string) => {
    if (!confirm("Tem certeza que deseja deletar este cliente?")) return;

    try {
      const { error } = await supabase.from("clientes").delete().eq("id", id);

      if (error) throw error;
    } catch (error) {
      console.error("Erro ao deletar cliente:", error);
      alert("Erro ao deletar cliente");
    }
  };

  const handleAddProfissional = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profissionalFormData.nome || !profissionalFormData.email) {
      alert("Preencha todos os campos obrigatórios");
      return;
    }

    try {
      const { error } = await supabase.from("profissionais").insert([
        {
          nome: profissionalFormData.nome,
          email: profissionalFormData.email,
          telefone: profissionalFormData.telefone || null,
          foto_url: profissionalFormData.foto_url || null,
          especialidades: profissionalFormData.especialidades || null,
          ativo: true,
        },
      ]);

      if (error) throw error;

      setProfissionalFormData({
        nome: "",
        email: "",
        telefone: "",
        foto_url: "",
        especialidades: "",
      });
      setShowProfissionalForm(false);
    } catch (error) {
      console.error("Erro ao adicionar profissional:", error);
      alert("Erro ao adicionar profissional");
    }
  };

  const handleDeleteProfissional = async (id: string) => {
    if (!confirm("Tem certeza que deseja deletar este profissional?")) return;

    try {
      const { error } = await supabase.from("profissionais").delete().eq("id", id);

      if (error) throw error;
    } catch (error) {
      console.error("Erro ao deletar profissional:", error);
      alert("Erro ao deletar profissional");
    }
  };

  const handleAddAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!appointmentFormData.cliente_id || !appointmentFormData.servico_id || !appointmentFormData.data_hora) {
      alert("Preencha todos os campos obrigatórios");
      return;
    }

    try {
      const { error } = await supabase.from("agendamentos").insert([
        {
          cliente_id: appointmentFormData.cliente_id,
          servico_id: appointmentFormData.servico_id,
          profissional_id: appointmentFormData.profissional_id || null,
          data_hora: appointmentFormData.data_hora,
          status: appointmentFormData.status,
          forma_pagamento: appointmentFormData.forma_pagamento,
          notas: appointmentFormData.notas || null,
        },
      ]);

      if (error) throw error;

      setAppointmentFormData({
        cliente_id: "",
        servico_id: "",
        profissional_id: "",
        data_hora: "",
        status: "pendente",
        forma_pagamento: "dinheiro",
        notas: "",
      });
      setShowAppointmentModal(false);
    } catch (error) {
      console.error("Erro ao adicionar agendamento:", error);
      alert("Erro ao adicionar agendamento");
    }
  };

  const handleUpdateAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAppointment) return;

    try {
      const { error } = await supabase
        .from("agendamentos")
        .update({
          profissional_id: appointmentFormData.profissional_id || null,
          status: appointmentFormData.status,
          forma_pagamento: appointmentFormData.forma_pagamento,
          notas: appointmentFormData.notas || null,
        })
        .eq("id", selectedAppointment.id);

      if (error) throw error;

      setShowAppointmentModal(false);
      setSelectedAppointment(null);
    } catch (error) {
      console.error("Erro ao atualizar agendamento:", error);
      alert("Erro ao atualizar agendamento");
    }
  };

  const handleDeleteAppointment = async (id: string) => {
    if (!confirm("Tem certeza que deseja deletar este agendamento?")) return;

    try {
      const { error } = await supabase.from("agendamentos").delete().eq("id", id);

      if (error) throw error;

      setShowAppointmentModal(false);
      setSelectedAppointment(null);
    } catch (error) {
      console.error("Erro ao deletar agendamento:", error);
      alert("Erro ao deletar agendamento");
    }
  };

  const handleSelectEvent = (event: CalendarEvent) => {
    setSelectedAppointment(event);
    setAppointmentFormData({
      cliente_id: event.resource.agendamento.cliente_id,
      servico_id: event.resource.agendamento.servico_id,
      profissional_id: event.resource.agendamento.profissional_id || "",
      data_hora: event.resource.agendamento.data_hora,
      status: event.resource.agendamento.status,
      forma_pagamento: event.resource.agendamento.forma_pagamento || "dinheiro",
      notas: event.resource.agendamento.notas || "",
    });
    setShowAppointmentModal(true);
  };

  const handleLogout = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error("Erro ao fazer logout:", error);
    }
  };

  // Tela de Login
  if (authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#0A1428] via-[#0D1F3C] to-[#0A1428] flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="card-premium">
            <div className="flex justify-center mb-6">
              <Loader className="w-8 h-8 text-[#0586D9] animate-spin" />
            </div>
            <p className="text-gray-400 text-center">Carregando...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#0A1428] via-[#0D1F3C] to-[#0A1428] flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="card-premium">
            <div className="flex justify-center mb-6">
              <img src="/premium-barbearia/NOVALOGO-P_REMIUMBARBEARIA_146475d2.png" alt="Premium Barbearia" className="w-16 h-16 rounded-lg" />
            </div>
            <h1 className="text-3xl font-bold text-white text-center mb-2">Premium</h1>
            <p className="text-gray-400 text-center mb-8">Painel Administrativo</p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  className="w-full px-4 py-3 rounded-lg bg-[#0A1428] border border-[#1F3A52] text-white placeholder-gray-500 focus:border-[#5EB8B6] focus:outline-none transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={authLoading2}
                className="w-full bg-gradient-to-r from-[#0586D9] to-[#1B9FE8] hover:from-[#054D9F] hover:to-[#0586D9] text-white font-bold py-3 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50"
              >
                {authLoading2 ? "Enviando..." : "Enviar Link de Acesso"}
              </button>

              <p className="text-xs text-gray-500 text-center mt-4">
                Você receberá um link de acesso por email
              </p>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1428] via-[#0D1F3C] to-[#0A1428] flex">
      {/* Top Navigation */}
      <nav className="fixed top-0 w-full z-40 bg-[#0A1428]/95 backdrop-blur-md border-b border-[#1F3A52]">
        <div className="flex items-center justify-between py-4 px-4">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <img src="/premium-barbearia/NOVALOGO-P_REMIUMBARBEARIA_146475d2.png" alt="Premium Barbearia" className="w-10 h-10 rounded-lg" />
              <span className="text-xl font-bold text-white hidden sm:inline">Premium</span>
            </div>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-gray-400 text-sm">{session.user?.email}</span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-gray-400 hover:text-[#0586D9] transition-colors"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-16 h-[calc(100vh-64px)] bg-[#0D1F3C] border-r border-[#1F3A52] transition-all duration-300 z-30 ${
          sidebarExpanded ? "w-64" : "w-20"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Tab Buttons */}
          <div className="flex-1 flex flex-col gap-2 p-4">
            <button
              onClick={() => setActiveTab("agenda")}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeTab === "agenda"
                  ? "bg-gradient-to-r from-[#0586D9] to-[#1B9FE8] text-white"
                  : "text-gray-400 hover:text-gray-300 hover:bg-[#1F3A52]"
              }`}
            >
              <CalendarIcon className="w-6 h-6 flex-shrink-0" />
              {sidebarExpanded && <span className="font-semibold">Agenda</span>}
            </button>

            <button
              onClick={() => setActiveTab("clientes")}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeTab === "clientes"
                  ? "bg-gradient-to-r from-[#0586D9] to-[#1B9FE8] text-white"
                  : "text-gray-400 hover:text-gray-300 hover:bg-[#1F3A52]"
              }`}
            >
              <Users className="w-6 h-6 flex-shrink-0" />
              {sidebarExpanded && <span className="font-semibold">Clientes</span>}
            </button>

            <button
              onClick={() => setActiveTab("profissionais")}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeTab === "profissionais"
                  ? "bg-gradient-to-r from-[#0586D9] to-[#1B9FE8] text-white"
                  : "text-gray-400 hover:text-gray-300 hover:bg-[#1F3A52]"
              }`}
            >
              <User className="w-6 h-6 flex-shrink-0" />
              {sidebarExpanded && <span className="font-semibold">Profissionais</span>}
            </button>

            <button
              onClick={() => setActiveTab("historico")}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeTab === "historico"
                  ? "bg-gradient-to-r from-[#0586D9] to-[#1B9FE8] text-white"
                  : "text-gray-400 hover:text-gray-300 hover:bg-[#1F3A52]"
              }`}
            >
              <History className="w-6 h-6 flex-shrink-0" />
              {sidebarExpanded && <span className="font-semibold">Histórico</span>}
            </button>
          </div>

          {/* Collapse Button */}
          <div className="p-4 border-t border-[#1F3A52]">
            <button
              onClick={() => setSidebarExpanded(!sidebarExpanded)}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-gray-400 hover:text-[#0586D9] hover:bg-[#1F3A52] transition-all"
            >
              {sidebarExpanded ? (
                <>
                  <ChevronLeft className="w-5 h-5" />
                  {sidebarExpanded && <span className="text-sm">Ocultar</span>}
                </>
              ) : (
                <ChevronRight className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main
        className={`flex-1 transition-all duration-300 ${sidebarExpanded ? "ml-64" : "ml-20"}`}
      >
        <div className="pt-20 pb-12 px-4 sm:px-6 lg:px-8">
          {/* Agenda Tab */}
          {activeTab === "agenda" && (
            <>
              <div className="mb-8 flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Agenda</h2>
                <button
                  onClick={() => {
                    setShowAppointmentModal(true);
                    setSelectedAppointment(null);
                    setAppointmentFormData({
                      cliente_id: "",
                      servico_id: "",
                      profissional_id: "",
                      data_hora: "",
                      status: "pendente",
                      forma_pagamento: "dinheiro",
                      notas: "",
                    });
                  }}
                  className="flex items-center gap-2 bg-gradient-to-r from-[#0586D9] to-[#1B9FE8] hover:from-[#054D9F] hover:to-[#0586D9] text-white font-bold py-2 px-4 rounded-lg transition-all duration-300"
                >
                  <Plus className="w-5 h-5" />
                  Novo Agendamento
                </button>
              </div>

              {loading ? (
                <div className="card-premium text-center py-8">
                  <Loader className="w-8 h-8 text-[#0586D9] animate-spin mx-auto" />
                  <p className="text-gray-400 mt-4">Carregando agenda...</p>
                </div>
              ) : (
                <CalendarProfissional
                  agendamentos={appointments}
                  profissionais={profissionais}
                  clientes={customers}
                  servicos={services}
                  onSelectEvent={handleSelectEvent}
                />
              )}
            </>
          )}

          {/* Clientes Tab */}
          {activeTab === "clientes" && (
            <>
              <div className="mb-8 flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Clientes</h2>
                <button
                  onClick={() => setShowForm(!showForm)}
                  className="flex items-center gap-2 bg-gradient-to-r from-[#0586D9] to-[#1B9FE8] hover:from-[#054D9F] hover:to-[#0586D9] text-white font-bold py-2 px-4 rounded-lg transition-all duration-300"
                >
                  <Plus className="w-5 h-5" />
                  Adicionar Cliente
                </button>
              </div>

              {showForm && (
                <div className="card-premium mb-8">
                  <h3 className="text-xl font-bold text-white mb-4">Novo Cliente</h3>
                  <form onSubmit={handleAddCustomer} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Telefone *
                      </label>
                      <input
                        type="tel"
                        placeholder="(69) 99999-9999"
                        value={formData.telefone}
                        onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                        className="w-full px-4 py-2 rounded-lg bg-[#0A1428] border border-[#1F3A52] text-white placeholder-gray-500 focus:border-[#5EB8B6] focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Nome *
                      </label>
                      <input
                        type="text"
                        placeholder="Nome completo"
                        value={formData.nome}
                        onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                        className="w-full px-4 py-2 rounded-lg bg-[#0A1428] border border-[#1F3A52] text-white placeholder-gray-500 focus:border-[#5EB8B6] focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        placeholder="email@exemplo.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2 rounded-lg bg-[#0A1428] border border-[#1F3A52] text-white placeholder-gray-500 focus:border-[#5EB8B6] focus:outline-none transition-colors"
                      />
                    </div>
                    <div className="flex gap-3">
                      <button
                        type="submit"
                        className="flex-1 bg-gradient-to-r from-[#0586D9] to-[#1B9FE8] hover:from-[#054D9F] hover:to-[#0586D9] text-white font-bold py-2 rounded-lg transition-all duration-300"
                      >
                        Adicionar
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowForm(false)}
                        className="flex-1 bg-[#1F3A52] hover:bg-[#2A4A62] text-white font-bold py-2 rounded-lg transition-all duration-300"
                      >
                        Cancelar
                      </button>
                    </div>
                  </form>
                </div>
              )}

              <div className="card-premium overflow-hidden">
                {loading ? (
                  <div className="text-center py-8">
                    <Loader className="w-8 h-8 text-[#0586D9] animate-spin mx-auto" />
                    <p className="text-gray-400 mt-4">Carregando clientes...</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-[#1F3A52]">
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                            Telefone
                          </th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                            Nome
                          </th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                            Email
                          </th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                            Status
                          </th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                            Ações
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {customers.map((customer) => {
                          const isNew = !appointments.some((a) => a.cliente_id === customer.id);
                          return (
                            <tr
                              key={customer.id}
                              className="border-b border-[#1F3A52] hover:bg-[#0D1F3C] transition-colors"
                            >
                              <td className="px-6 py-4 text-sm text-white">{customer.telefone}</td>
                              <td className="px-6 py-4 text-sm text-white">{customer.nome}</td>
                              <td className="px-6 py-4 text-sm text-gray-400">{customer.email || "-"}</td>
                              <td className="px-6 py-4 text-sm">
                                {isNew ? (
                                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#0586D9]/20 text-[#0586D9] text-xs font-medium">
                                    <Check className="w-3 h-3" />
                                    Novo
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gray-500/20 text-gray-400 text-xs font-medium">
                                    <X className="w-3 h-3" />
                                    Recorrente
                                  </span>
                                )}
                              </td>
                              <td className="px-6 py-4 text-sm">
                                <button
                                  onClick={() => handleDeleteCustomer(customer.id)}
                                  className="inline-block px-3 py-1 bg-red-500/20 text-red-400 rounded hover:bg-red-500/30 transition-colors"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>

                    {customers.length === 0 && (
                      <div className="text-center py-8">
                        <p className="text-gray-400">Nenhum cliente cadastrado</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          )}

          {/* Profissionais Tab */}
          {activeTab === "profissionais" && (
            <>
              <div className="mb-8 flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Profissionais</h2>
                <button
                  onClick={() => setShowProfissionalForm(!showProfissionalForm)}
                  className="flex items-center gap-2 bg-gradient-to-r from-[#0586D9] to-[#1B9FE8] hover:from-[#054D9F] hover:to-[#0586D9] text-white font-bold py-2 px-4 rounded-lg transition-all duration-300"
                >
                  <Plus className="w-5 h-5" />
                  Adicionar Profissional
                </button>
              </div>

              {showProfissionalForm && (
                <div className="card-premium mb-8">
                  <h3 className="text-xl font-bold text-white mb-4">Novo Profissional</h3>
                  <form onSubmit={handleAddProfissional} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Nome *
                      </label>
                      <input
                        type="text"
                        placeholder="Nome completo"
                        value={profissionalFormData.nome}
                        onChange={(e) =>
                          setProfissionalFormData({ ...profissionalFormData, nome: e.target.value })
                        }
                        className="w-full px-4 py-2 rounded-lg bg-[#0A1428] border border-[#1F3A52] text-white placeholder-gray-500 focus:border-[#5EB8B6] focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        placeholder="email@exemplo.com"
                        value={profissionalFormData.email}
                        onChange={(e) =>
                          setProfissionalFormData({ ...profissionalFormData, email: e.target.value })
                        }
                        className="w-full px-4 py-2 rounded-lg bg-[#0A1428] border border-[#1F3A52] text-white placeholder-gray-500 focus:border-[#5EB8B6] focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Telefone
                      </label>
                      <input
                        type="tel"
                        placeholder="(69) 99999-9999"
                        value={profissionalFormData.telefone}
                        onChange={(e) =>
                          setProfissionalFormData({ ...profissionalFormData, telefone: e.target.value })
                        }
                        className="w-full px-4 py-2 rounded-lg bg-[#0A1428] border border-[#1F3A52] text-white placeholder-gray-500 focus:border-[#5EB8B6] focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        URL da Foto
                      </label>
                      <input
                        type="url"
                        placeholder="https://exemplo.com/foto.jpg"
                        value={profissionalFormData.foto_url}
                        onChange={(e) =>
                          setProfissionalFormData({ ...profissionalFormData, foto_url: e.target.value })
                        }
                        className="w-full px-4 py-2 rounded-lg bg-[#0A1428] border border-[#1F3A52] text-white placeholder-gray-500 focus:border-[#5EB8B6] focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Especialidades
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: Corte clássico, Barba, Design"
                        value={profissionalFormData.especialidades}
                        onChange={(e) =>
                          setProfissionalFormData({
                            ...profissionalFormData,
                            especialidades: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2 rounded-lg bg-[#0A1428] border border-[#1F3A52] text-white placeholder-gray-500 focus:border-[#5EB8B6] focus:outline-none transition-colors"
                      />
                    </div>
                    <div className="flex gap-3">
                      <button
                        type="submit"
                        className="flex-1 bg-gradient-to-r from-[#0586D9] to-[#1B9FE8] hover:from-[#054D9F] hover:to-[#0586D9] text-white font-bold py-2 rounded-lg transition-all duration-300"
                      >
                        Adicionar
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowProfissionalForm(false)}
                        className="flex-1 bg-[#1F3A52] hover:bg-[#2A4A62] text-white font-bold py-2 rounded-lg transition-all duration-300"
                      >
                        Cancelar
                      </button>
                    </div>
                  </form>
                </div>
              )}

              <div className="card-premium overflow-hidden">
                {loading ? (
                  <div className="text-center py-8">
                    <Loader className="w-8 h-8 text-[#0586D9] animate-spin mx-auto" />
                    <p className="text-gray-400 mt-4">Carregando profissionais...</p>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
                    {profissionais.map((prof) => (
                      <div
                        key={prof.id}
                        className="p-4 rounded-lg bg-[#0D1F3C] border border-[#1F3A52] hover:border-[#0586D9] transition-colors"
                      >
                        <div className="flex items-start gap-3 mb-3">
                          {prof.foto_url ? (
                            <img
                              src={prof.foto_url}
                              alt={prof.nome}
                              className="w-12 h-12 rounded-full object-cover"
                            />
                          ) : (
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0586D9] to-[#1B9FE8] flex items-center justify-center text-white font-bold">
                              {prof.nome.charAt(0).toUpperCase()}
                            </div>
                          )}
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-white truncate">{prof.nome}</p>
                            <p className="text-xs text-gray-400 truncate">{prof.email}</p>
                          </div>
                          <button
                            onClick={() => handleDeleteProfissional(prof.id)}
                            className="text-red-400 hover:text-red-300 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        {prof.especialidades && (
                          <p className="text-xs text-gray-400 mb-2">{prof.especialidades}</p>
                        )}
                        {prof.telefone && (
                          <p className="text-xs text-gray-400">{prof.telefone}</p>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {profissionais.length === 0 && (
                  <div className="text-center py-8">
                    <p className="text-gray-400">Nenhum profissional cadastrado</p>
                  </div>
                )}
              </div>
            </>
          )}

          {/* Histórico Tab */}
          {activeTab === "historico" && (
            <>
              <h2 className="text-2xl font-bold text-white mb-8">Histórico de Agendamentos</h2>

              <div className="card-premium overflow-hidden">
                {loading ? (
                  <div className="text-center py-8">
                    <Loader className="w-8 h-8 text-[#0586D9] animate-spin mx-auto" />
                    <p className="text-gray-400 mt-4">Carregando histórico...</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-[#1F3A52]">
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                            Cliente
                          </th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                            Profissional
                          </th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                            Serviço
                          </th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                            Data/Hora
                          </th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                            Status
                          </th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                            Pagamento
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {appointments.map((appointment) => {
                          const cliente = customers.find((c) => c.id === appointment.cliente_id);
                          const servico = services.find((s) => s.id === appointment.servico_id);
                          const profissional = profissionais.find(
                            (p) => p.id === appointment.profissional_id
                          );

                          return (
                            <tr
                              key={appointment.id}
                              className="border-b border-[#1F3A52] hover:bg-[#0D1F3C] transition-colors"
                            >
                              <td className="px-6 py-4 text-sm text-white">{cliente?.nome || "-"}</td>
                              <td className="px-6 py-4 text-sm text-white">
                                {profissional?.nome || "-"}
                              </td>
                              <td className="px-6 py-4 text-sm text-white">{servico?.nome || "-"}</td>
                              <td className="px-6 py-4 text-sm text-gray-400">
                                {format(new Date(appointment.data_hora), "dd/MM/yyyy HH:mm", {
                                  locale: ptBR,
                                })}
                              </td>
                              <td className="px-6 py-4 text-sm">
                                <span
                                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                                    appointment.status === "concluído"
                                      ? "bg-[#10B981]/20 text-[#10B981]"
                                      : appointment.status === "confirmado"
                                        ? "bg-[#5EB8B6]/20 text-[#5EB8B6]"
                                        : appointment.status === "cancelado"
                                          ? "bg-red-500/20 text-red-400"
                                          : "bg-[#0586D9]/20 text-[#0586D9]"
                                  }`}
                                >
                                  {appointment.status === "concluído" && <Check className="w-3 h-3" />}
                                  {appointment.status}
                                </span>
                              </td>
                              <td className="px-6 py-4 text-sm text-gray-400">
                                {appointment.forma_pagamento || "-"}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>

                    {appointments.length === 0 && (
                      <div className="text-center py-8">
                        <p className="text-gray-400">Nenhum agendamento registrado</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </main>

      {/* Appointment Modal */}
      {showAppointmentModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="card-premium max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">
                {selectedAppointment ? "Editar Agendamento" : "Novo Agendamento"}
              </h2>
              <button
                onClick={() => {
                  setShowAppointmentModal(false);
                  setSelectedAppointment(null);
                }}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form
              onSubmit={selectedAppointment ? handleUpdateAppointment : handleAddAppointment}
              className="space-y-4"
            >
              {!selectedAppointment && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Cliente *
                    </label>
                    <select
                      value={appointmentFormData.cliente_id}
                      onChange={(e) =>
                        setAppointmentFormData({
                          ...appointmentFormData,
                          cliente_id: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 rounded-lg bg-[#0A1428] border border-[#1F3A52] text-white focus:border-[#5EB8B6] focus:outline-none transition-colors"
                    >
                      <option value="">Selecione um cliente</option>
                      {customers.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.nome} ({c.telefone})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Serviço *
                    </label>
                    <select
                      value={appointmentFormData.servico_id}
                      onChange={(e) =>
                        setAppointmentFormData({
                          ...appointmentFormData,
                          servico_id: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 rounded-lg bg-[#0A1428] border border-[#1F3A52] text-white focus:border-[#5EB8B6] focus:outline-none transition-colors"
                    >
                      <option value="">Selecione um serviço</option>
                      {services.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.nome} - R$ {s.preco}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Data e Hora *
                    </label>
                    <input
                      type="datetime-local"
                      value={appointmentFormData.data_hora}
                      onChange={(e) =>
                        setAppointmentFormData({
                          ...appointmentFormData,
                          data_hora: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 rounded-lg bg-[#0A1428] border border-[#1F3A52] text-white focus:border-[#5EB8B6] focus:outline-none transition-colors"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Profissional
                </label>
                <select
                  value={appointmentFormData.profissional_id}
                  onChange={(e) =>
                    setAppointmentFormData({
                      ...appointmentFormData,
                      profissional_id: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 rounded-lg bg-[#0A1428] border border-[#1F3A52] text-white focus:border-[#5EB8B6] focus:outline-none transition-colors"
                >
                  <option value="">Selecione um profissional</option>
                  {profissionais.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.nome}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Status</label>
                <select
                  value={appointmentFormData.status}
                  onChange={(e) =>
                    setAppointmentFormData({ ...appointmentFormData, status: e.target.value })
                  }
                  className="w-full px-4 py-2 rounded-lg bg-[#0A1428] border border-[#1F3A52] text-white focus:border-[#5EB8B6] focus:outline-none transition-colors"
                >
                  <option value="pendente">Pendente</option>
                  <option value="confirmado">Confirmado</option>
                  <option value="concluído">Concluído</option>
                  <option value="cancelado">Cancelado</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Forma de Pagamento
                </label>
                <select
                  value={appointmentFormData.forma_pagamento}
                  onChange={(e) =>
                    setAppointmentFormData({
                      ...appointmentFormData,
                      forma_pagamento: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 rounded-lg bg-[#0A1428] border border-[#1F3A52] text-white focus:border-[#5EB8B6] focus:outline-none transition-colors"
                >
                  <option value="dinheiro">Dinheiro</option>
                  <option value="cartao">Cartão</option>
                  <option value="pix">PIX</option>
                  <option value="cheque">Cheque</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Notas</label>
                <textarea
                  value={appointmentFormData.notas}
                  onChange={(e) =>
                    setAppointmentFormData({ ...appointmentFormData, notas: e.target.value })
                  }
                  placeholder="Observações sobre o agendamento..."
                  rows={3}
                  className="w-full px-4 py-2 rounded-lg bg-[#0A1428] border border-[#1F3A52] text-white placeholder-gray-500 focus:border-[#5EB8B6] focus:outline-none transition-colors resize-none"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-[#0586D9] to-[#1B9FE8] hover:from-[#054D9F] hover:to-[#0586D9] text-white font-bold py-2 rounded-lg transition-all duration-300"
                >
                  {selectedAppointment ? "Atualizar" : "Criar Agendamento"}
                </button>
                {selectedAppointment && (
                  <button
                    type="button"
                    onClick={() => handleDeleteAppointment(selectedAppointment.id)}
                    className="bg-red-500/20 hover:bg-red-500/30 text-red-400 font-bold py-2 px-4 rounded-lg transition-all duration-300"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setShowAppointmentModal(false);
                    setSelectedAppointment(null);
                  }}
                  className="flex-1 bg-[#1F3A52] hover:bg-[#2A4A62] text-white font-bold py-2 rounded-lg transition-all duration-300"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
