export default function InputLabel({ value, htmlFor, className = '', children, required = false }) {
    return (
        <label htmlFor={htmlFor} className={`block text-lg font-semibold text-ink-800 mb-2 ${className}`}>
            {value ?? children}
            {required && <span className="text-rose-600 ml-1" aria-label="wajib diisi">*</span>}
        </label>
    );
}
