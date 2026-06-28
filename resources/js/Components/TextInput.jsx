import { forwardRef } from 'react';

const TextInput = forwardRef(function TextInput(
    { type = 'text', className = '', isFocused = false, ...props },
    ref,
) {
    return (
        <input
            {...props}
            type={type}
            ref={ref}
            autoFocus={isFocused}
            className={
                'block w-full rounded-xl border-2 border-ink-200 bg-white text-lg py-3 px-4 ' +
                'text-ink-900 placeholder:text-ink-400 ' +
                'focus:border-brand-400 focus:ring-brand-300 focus:ring-2 ' +
                'disabled:bg-ink-100 disabled:text-ink-400 ' +
                className
            }
        />
    );
});

export default TextInput;
