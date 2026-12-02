import { useEffect, useState } from 'react';
import { subscribe, unsubscribe } from './resources/API';

export function Effects(props: { sourceId: string }) {
    const { sourceId } = props;
    const [lastMessage, setLastMessage] = useState<string | null>(null);

    useEffect(() => {
        setLastMessage(null);
        const callback = (message: string) => {
            setLastMessage(message);
        };
        subscribe(sourceId, callback);
        return () => {
            unsubscribe(sourceId, callback);
        };
    }, [sourceId]);

    return (
        <div>
            {sourceId}: {lastMessage === null ? -1 : lastMessage}
        </div>
    );
}
