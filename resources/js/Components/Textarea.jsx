import { forwardRef } from 'react';

const Textarea = forwardRef(function Textarea({ className = '', rows = 4, ...props }, ref) {
    return (
        <textarea
            ref={ref}
            rows={rows}
            {...props}
            className={
                'block w-full rounded-xl border-2 border-ink-200 bg-white text-lg py-3 px-4 ' +
                'text-ink-900 placeholder:text-ink-400 ' +
                'focus:border-brand-400 focus:ring-brand-300 focus:ring-2 ' +
                className
            }
        />
    );
});

export default Textarea;
