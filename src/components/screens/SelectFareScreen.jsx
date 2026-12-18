import { INITIAL_TICKETS } from '../../constants/mockData';
import '../../App.css'
export default function SelectFareScreen({ onSelectTicket }) {
  return (
    <div>
      <h2>ご希望のボタンを押してください</h2>
      <div>
        {INITIAL_TICKETS.map((ticket) => (
          <button
            key={ticket.id}
            className="button-1"
            onClick={() => onSelectTicket(ticket)}
          >
            {ticket.name}
            <span>{ticket.fare}円</span>
          </button>
        ))}
      </div>
    </div>
  );
}