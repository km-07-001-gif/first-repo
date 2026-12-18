export default function SuccessScreen({ onReset }) {
  return (
    <div>
      <h2>ありがとうございました</h2>
      <p>きっぷとお釣りを お取りください</p>
      <button
        onClick={onReset}
      >
        はじめに戻る
      </button>
    </div>
  );
}