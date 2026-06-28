export default function StatCard({ label, value, icon, color = 'brand' }) {
    const colors = {
        brand:   'from-brand-400 to-brand-600 border-brand-700',
        amber:   'from-amber-400 to-amber-600 border-amber-700',
        emerald: 'from-emerald-400 to-emerald-600 border-emerald-700',
        rose:    'from-rose-400 to-rose-600 border-rose-700',
        ink:     'from-ink-500 to-ink-700 border-ink-800',
    }[color];

    return (
        <div className="card p-6">
            <div className="flex items-center gap-4">
                <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${colors} border-b-4 flex items-center justify-center shadow-pop`}>
                    <span className="text-3xl" aria-hidden>{icon}</span>
                </div>
                <div>
                    <div className="text-sm font-semibold text-ink-500 uppercase tracking-wider">{label}</div>
                    <div className="text-4xl font-display font-bold text-ink-950 leading-none mt-1">{value}</div>
                </div>
            </div>
        </div>
    );
}
