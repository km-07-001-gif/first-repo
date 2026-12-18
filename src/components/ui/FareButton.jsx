function Button({ children, onClick }) {
  return (
    <button onClick={onClick} className="button-1">
      {children}
    </button>
  )
}