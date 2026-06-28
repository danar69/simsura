export default function Badge({ label, variant = 'slate', className = '' }) {
    const icon = {
        amber:   '⏳',
        emerald: '✅',
        rose:    '❌',
        slate:   '•',
    }[variant];

    return (
        <span className={`badge badge-${variant} ${className}`}>
            <span aria-hidden>{icon}</span>
            {label}
        </span>
    );
}
