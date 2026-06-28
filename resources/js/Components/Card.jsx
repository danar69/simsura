export default function Card({ children, className = '', padding = 'p-6' }) {
    return (
        <div className={`card ${padding} ${className}`}>
            {children}
        </div>
    );
}
