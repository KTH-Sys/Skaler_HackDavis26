export default function Card({ children, style, className }) {
  return (
    <div
      className={className}
      style={{
        background: '#FFFFFF',
        borderRadius: 16,
        border: '1.5px solid #A8CFEE',
        padding: 16,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
