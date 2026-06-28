export default function Logo({ size = 'md' }) {
    const sizes = {
        sm: { box: 'h-10 w-10', text: 'text-lg', icon: 'text-xl' },
        md: { box: 'h-12 w-12', text: 'text-xl', icon: 'text-2xl' },
        lg: { box: 'h-16 w-16', text: 'text-3xl', icon: 'text-4xl' },
    }[size];

    return (
        <div className="flex items-center gap-3">
            <div className={`${sizes.box} rounded-2xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center shadow-pop border-b-4 border-brand-700`}>
                <span className={sizes.icon} aria-hidden>📄</span>
            </div>
            <div className="leading-tight">
                <div className={`font-display font-bold ${sizes.text} text-ink-950`}>SIMSURA</div>
                <div className="text-xs font-semibold text-ink-500 uppercase tracking-wider">Surat RT Online</div>
            </div>
        </div>
    );
}
