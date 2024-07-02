'use client';

import React, { useRef, useState } from 'react';
import { Input } from '@nextui-org/react';

export default function Home() {
    const [cardNumber, setCardNumber] = useState('');
    const cardInputRef = useRef(null);
    const prevValueRef = useRef('');

    const formatCardNumber = (value) => {
        return value
            .replace(/\D/g, '')
            .substr(0, 16)
            .replace(/(.{4})/g, '$1 ')
            .trim();
    };

    const handleCardInputChange = (event) => {
        const inputElement = cardInputRef.current;
        const prevValue = prevValueRef.current;
        const selectionStart = inputElement.selectionStart;

        const rawValue = event.target.value.replace(/\s+/g, '');
        const formattedValue = formatCardNumber(rawValue);

        let cursorPosition = selectionStart;
        if (rawValue.length !== prevValue.length) {
            const addedChars = rawValue.length > prevValue.length;
            const numSpacesBeforeCursor =
                formattedValue.slice(0, cursorPosition).split(' ').length - 1;
            cursorPosition += (addedChars ? 1 : -1) * numSpacesBeforeCursor;
        }

        setCardNumber(formattedValue);
        prevValueRef.current = rawValue;

        setTimeout(() => inputElement.setSelectionRange(cursorPosition, cursorPosition), 0);
    };

    return (
        <div className="flex w-full flex-wrap md:flex-nowrap gap-4">
            <Input
                ref={cardInputRef}
                value={cardNumber}
                onChange={handleCardInputChange}
                label="Card Number"
                placeholder="Enter your card number"
            />
        </div>
    );
}
