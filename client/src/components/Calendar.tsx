import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import { format, parse, startOfWeek, getDay, addHours } from "date-fns";
import { ptBR } from "date-fns/locale/pt-BR";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { Agendamento, Cliente, Servico } from "@/lib/supabase";

const locales = {
  "pt-BR": ptBR,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  resource: {
    agendamento: Agendamento;
    cliente?: Cliente;
    servico?: Servico;
  };
}

interface CalendarComponentProps {
  agendamentos: Agendamento[];
  clientes: Cliente[];
  servicos: Servico[];
  onSelectEvent: (event: CalendarEvent) => void;
  onSelectSlot?: (slotInfo: { start: Date; end: Date }) => void;
}

export function CalendarComponent({
  agendamentos,
  clientes,
  servicos,
  onSelectEvent,
  onSelectSlot,
}: CalendarComponentProps) {
  const events: CalendarEvent[] = agendamentos.map((agendamento) => {
    const start = new Date(agendamento.data_hora);
    const servico = servicos.find((s) => s.id === agendamento.servico_id);
    const duracao = servico?.duracao_minutos || 30;
    const end = addHours(start, duracao / 60);

    const cliente = clientes.find((c) => c.id === agendamento.cliente_id);

    return {
      id: agendamento.id,
      title: `${cliente?.nome || "Cliente"} - ${servico?.nome || "Serviço"}`,
      start,
      end,
      resource: {
        agendamento,
        cliente,
        servico,
      },
    };
  });

  const eventStyleGetter = (event: CalendarEvent) => {
    const status = event.resource.agendamento.status;
    let bgColor = "#0586D9";

    if (status === "confirmado") bgColor = "#5EB8B6";
    if (status === "concluído") bgColor = "#10B981";
    if (status === "cancelado") bgColor = "#EF4444";

    return {
      style: {
        backgroundColor: bgColor,
        borderRadius: "8px",
        opacity: 0.8,
        color: "white",
        border: "0px",
        display: "block",
      },
    };
  };

  return (
    <div className="bg-[#0A1428] rounded-lg overflow-hidden border border-[#1F3A52]" style={{ height: "600px" }}>
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: "100%" }}
        onSelectEvent={onSelectEvent}
        onSelectSlot={onSelectSlot}
        selectable={!!onSelectSlot}
        popup
        eventPropGetter={eventStyleGetter}
        views={["month", "week", "day", "agenda"]}
        defaultView="week"
        defaultDate={new Date()}
        messages={{
          today: "Hoje",
          previous: "Anterior",
          next: "Próximo",
          month: "Mês",
          week: "Semana",
          day: "Dia",
          agenda: "Agenda",
          date: "Data",
          time: "Hora",
          event: "Evento",
          noEventsInRange: "Nenhum agendamento neste período",
        }}
        culture="pt-BR"
      />
      <style>{`
        .rbc-calendar {
          font-family: inherit;
          color: #e5e7eb;
        }
        .rbc-header {
          background-color: #0D1F3C;
          color: #e5e7eb;
          border-color: #1F3A52;
          padding: 12px 4px;
          font-weight: 600;
        }
        .rbc-today {
          background-color: #0586D9 !important;
          opacity: 0.1;
        }
        .rbc-off-range-bg {
          background-color: #0A1428;
        }
        .rbc-date-cell {
          padding: 4px;
          color: #e5e7eb;
        }
        .rbc-toolbar {
          background-color: #0D1F3C;
          border-color: #1F3A52;
          padding: 12px;
          gap: 8px;
          flex-wrap: wrap;
        }
        .rbc-toolbar button {
          background-color: #1F3A52;
          color: #e5e7eb;
          border: 1px solid #2A4A62;
          border-radius: 6px;
          padding: 6px 12px;
          font-size: 12px;
          cursor: pointer;
          transition: all 0.2s;
        }
        .rbc-toolbar button:hover {
          background-color: #2A4A62;
          border-color: #0586D9;
        }
        .rbc-toolbar button.rbc-active {
          background-color: #0586D9;
          border-color: #0586D9;
        }
        .rbc-month-view,
        .rbc-time-view {
          border-color: #1F3A52;
          background-color: #0A1428;
        }
        .rbc-time-slot {
          background-color: #0A1428;
        }
        .rbc-time-header {
          border-color: #1F3A52;
        }
        .rbc-time-header-gutter {
          background-color: #0D1F3C;
          border-color: #1F3A52;
        }
        .rbc-timeslot-group {
          border-color: #1F3A52;
        }
        .rbc-day-bg {
          background-color: #0A1428;
          border-color: #1F3A52;
        }
        .rbc-current-time-indicator {
          background-color: #0586D9;
        }
        .rbc-event {
          padding: 4px 6px;
          font-size: 12px;
        }
        .rbc-event-content {
          white-space: normal;
          word-wrap: break-word;
        }
        .rbc-agenda-view {
          background-color: #0A1428;
          color: #e5e7eb;
        }
        .rbc-agenda-view table {
          border-color: #1F3A52;
        }
        .rbc-agenda-view table.rbc-agenda-table tbody > tr > td {
          border-color: #1F3A52;
          padding: 12px;
        }
        .rbc-agenda-view table.rbc-agenda-table tbody > tr + tr > td {
          border-color: #1F3A52;
        }
        .rbc-agenda-view table.rbc-agenda-table tbody > tr.rbc-off-range {
          color: #6b7280;
        }
        .rbc-agenda-view table.rbc-agenda-table tbody > tr.rbc-today {
          background-color: #0586D9;
          opacity: 0.1;
        }
        .rbc-show-more {
          background-color: #1F3A52;
          color: #0586D9;
          border-radius: 4px;
          cursor: pointer;
          padding: 4px 8px;
          font-size: 12px;
        }
        .rbc-show-more:hover {
          background-color: #2A4A62;
        }
        .rbc-overlay {
          background-color: #0D1F3C;
          border: 1px solid #1F3A52;
          border-radius: 8px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
        }
        .rbc-overlay-header {
          background-color: #0586D9;
          color: white;
          padding: 12px;
          border-radius: 8px 8px 0 0;
        }
      `}</style>
    </div>
  );
}
