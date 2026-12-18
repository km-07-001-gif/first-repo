export default function PaymentScreen({ selectedTicket, onPay, onCancel }) {
  return (
    <div>
      <h2>お金をお入れください</h2>
      <div>
        <p>{selectedTicket.name}({selectedTicket.fare}円)</p>
        <p>投入金額:0円</p>
      </div>

      <div>
        <button onClick={() => onPay(selectedTicket.fare)}>{selectedTicket.fare}円を投入する</button>
        <button onClick={() => onPay(1000)}>1000円を投入する</button>
        <button onClick={onCancel}>キャンセル</button>
      </div>
    </div>
  );
};