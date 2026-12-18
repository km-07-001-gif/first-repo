import '../../App.css'
export default function Header() {
  return (
    <header style={{ display: 'flex', alignItems: 'center',backgroundColor: '#202020' }}>
      <h1 style={{ color: '#ffffff', height: '100px' ,fontSize: '70px', margin: '0' }}>JR北日本</h1>
      <button style={{ marginLeft: 'auto' }} className="button-config">設定</button>
    </header>
  );
}