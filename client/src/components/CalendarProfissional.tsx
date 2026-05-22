import { useState, useMemo } from "react";
import { format, startOfWeek, addDays, isSameDay, startOfDay, endOfDay } from "date-fns";
import { ptBR } from "date-fns/locale/pt-BR";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Agendamento, Profissional, Cliente, Servico } from "@/lib/supabase";

interface CalendarProfissionalProps {
  agendamentos: Agendamento[];
  profissionais: Profissional[];
  clientes: Cliente[];
  servicos: Servico[];
  onSelectEvent: (event: any) => void;
}

export function CalendarProfissional({
  agendamentos,
  profissionais,
  clientes,
  servicos,
  onSelectEvent,
}: CalendarProfissionalProps) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 });
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const hoursOfDay = Array.from({ length: 12 }, (_, i) => i + 8); // 8am to 8pm

  const getAgendamentosForProfissionalAndDay = (profissionalId: string, day: Date) => {
    return agendamentos.filter((a) => {
      const aDate = new Date(a.data_hora);
      return (
        a.profissional_id === profissionalId &&
        isSameDay(aDate, day) &&
        (a.status === "pendente" || a.status === "confirmado" || a.status === "concluído")
      );
    });
  };

  const getAgendamentoStyle = (agendamento: Agendamento) => {
    const startDate = new Date(agendamento.data_hora);
    const hour = startDate.getHours();
    const minute = startDate.getMinutes();
    const topOffset = (hour - 8) * 80 + (minute / 60) * 80;

    let bgColor = "bg-[#0586D9]/20 border-[#0586D9]";
    if (agendamento.status === "confirmado") {
      bgColor = "bg-[#5EB8B6]/20 border-[#5EB8B6]";
    } else if (agendamento.status === "concluído") {
      bgColor = "bg-[#10B981]/20 border-[#10B981]";
    }

    return {
      top: `${topOffset}px`,
      height: "80px",
      className: `absolute left-0 right-0 mx-2 p-2 rounded border-l-4 ${bgColor} text-white text-xs cursor-pointer hover:opacity-80 transition-opacity`,
    };
  };

  return (
    <div className="card-premium overflow-hidden">
      {/* Header com navegação */}
      <div className="flex items-center justify-between p-4 border-b border-[#1F3A52]">
        <button
          onClick={() => setCurrentDate(addDays(currentDate, -7))}
          className="p-2 hover:bg-[#1F3A52] rounded transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-gray-400" />
        </button>
        <h2 className="text-lg font-bold text-white">
          {format(weekStart, "dd 'de' MMMM", { locale: ptBR })} -{" "}
          {format(addDays(weekStart, 6), "dd 'de' MMMM", { locale: ptBR })}
        </h2>
        <button
          onClick={() => setCurrentDate(addDays(currentDate, 7))}
          className="p-2 hover:bg-[#1F3A52] rounded transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </button>
      </div>

      {/* Calendário */}
      <div className="overflow-x-auto">
        <div className="inline-block min-w-full">
          {/* Header com dias da semana */}
          <div className="flex border-b border-[#1F3A52]">
            <div className="w-32 flex-shrink-0 p-4 border-r border-[#1F3A52]">
              <p className="text-xs text-gray-400 font-semibold">Horário</p>
            </div>
            {weekDays.map((day) => (
              <div key={day.toISOString()} className="flex-1 min-w-[200px] p-4 border-r border-[#1F3A52]">
                <p className="text-sm font-semibold text-white">
                  {format(day, "EEE", { locale: ptBR })}
                </p>
                <p className="text-xs text-gray-400">{format(day, "dd/MM")}</p>
              </div>
            ))}
          </div>

          {/* Profissionais e seus agendamentos */}
          {profissionais.map((profissional) => (
            <div key={profissional.id} className="border-b border-[#1F3A52]">
              {/* Header do profissional */}
              <div className="flex bg-[#0D1F3C]">
                <div className="w-32 flex-shrink-0 p-4 border-r border-[#1F3A52] flex items-center gap-3">
                  {profissional.foto_url ? (
                    <img
                      src={profissional.foto_url}
                      alt={profissional.nome}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0586D9] to-[#1B9FE8] flex items-center justify-center text-white font-bold text-sm">
                      {profissional.nome.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white truncate">{profissional.nome}</p>
                    <p className="text-xs text-gray-400 truncate">{profissional.especialidades || "Geral"}</p>
                  </div>
                </div>

                {/* Timeline do profissional */}
                {weekDays.map((day) => (
                  <div
                    key={`${profissional.id}-${day.toISOString()}`}
                    className="flex-1 min-w-[200px] border-r border-[#1F3A52] relative"
                    style={{ minHeight: `${hoursOfDay.length * 80}px` }}
                  >
                    {/* Grid de horas */}
                    {hoursOfDay.map((hour) => (
                      <div
                        key={hour}
                        className="h-20 border-b border-[#1F3A52] border-dashed relative"
                      >
                        {/* Agendamentos */}
                      </div>
                    ))}

                    {/* Agendamentos do profissional */}
                    {getAgendamentosForProfissionalAndDay(profissional.id, day).map((agendamento) => {
                      const cliente = clientes.find((c) => c.id === agendamento.cliente_id);
                      const servico = servicos.find((s) => s.id === agendamento.servico_id);
                      const style = getAgendamentoStyle(agendamento);

                      return (
                        <div
                          key={agendamento.id}
                          style={{
                            top: style.top,
                            height: style.height,
                          }}
                          className={style.className}
                          onClick={() =>
                            onSelectEvent({
                              id: agendamento.id,
                              title: cliente?.nome || "Cliente",
                              start: new Date(agendamento.data_hora),
                              end: new Date(agendamento.data_hora),
                              resource: {
                                agendamento,
                                cliente,
                                servico,
                                profissional,
                              },
                            })
                          }
                        >
                          <p className="font-semibold truncate">{cliente?.nome || "Cliente"}</p>
                          <p className="text-xs truncate">{servico?.nome || "Serviço"}</p>
                          <p className="text-xs">
                            {format(new Date(agendamento.data_hora), "HH:mm")}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Mensagem se não houver profissionais */}
          {profissionais.length === 0 && (
            <div className="p-8 text-center">
              <p className="text-gray-400">Nenhum profissional cadastrado</p>
            </div>
          )}
        </div>
      </div>

      {/* Legenda de cores */}
      <div className="p-4 border-t border-[#1F3A52] flex gap-6 flex-wrap">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-[#0586D9]/20 border-l-4 border-[#0586D9]"></div>
          <span className="text-xs text-gray-400">Pendente</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-[#5EB8B6]/20 border-l-4 border-[#5EB8B6]"></div>
          <span className="text-xs text-gray-400">Confirmado</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-[#10B981]/20 border-l-4 border-[#10B981]"></div>
          <span className="text-xs text-gray-400">Concluído</span>
        </div>
      </div>
    </div>
  );
}
