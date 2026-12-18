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
            <span>{ticket.fare}</span>
          </button>
        ))}
      </div>
    </div>
  );
}