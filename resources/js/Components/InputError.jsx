export default function InputError({ message, className = '' }) {
    if (!message) return null;
    return (
        <p className={`mt-2 text-base font-medium text-rose-600 flex items-center gap-1.5 ${className}`}>
            <span aria-hidden>⚠️</span> {message}
        </p>
    );
}
