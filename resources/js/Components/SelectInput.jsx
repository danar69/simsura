import { forwardRef } from 'react';

const SelectInput = forwardRef(function SelectInput({ className = '', children, ...props }, ref) {
    return (
        <select
            ref={ref}
            {...props}
            className={
                'block w-full rounded-xl border-2 border-ink-200 bg-white text-lg py-3 px-4 ' +
                'text-ink-900 ' +
                'focus:border-brand-400 focus:ring-brand-300 focus:ring-2 ' +
                className
            }
        >
            {children}
        </select>
    );
});

export default SelectInput;
