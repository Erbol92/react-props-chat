import './MessageHistory.css'

type MessageFrom = {
    name: string;
}

type MessageType = 'response' | 'message' | 'typing';

type Message = {
    id: string;
    from: MessageFrom;
    type: MessageType;
    time: string;
    text?: string
}

type Messages = {list: Message[]}

export function MessageHistory({ list }: Messages) {

    const messTypeClass = (mesType: MessageType)=>{
        switch (mesType){
            case "response":
                return "message-response";
            case "message":
                return "message-own";
            case "typing":
                return "message-typing";
        }
            
    }

    return (
        list.map((message) => (
            <div className="chat-history" key={message.id}>
                <div className={`message-item ${messTypeClass(message.type)}`}>
                    <div className="message-header">
                        <span className="message-author">{message.from.name}</span>
                        <span className="message-time">{message.time}</span>
                    </div>
                    {message.type === 'typing' ? (
                        <div className="typing-indicator"><span>печатает...</span></div>
                    ) : (
                        <div className="message-bubble">
                            {message.text}
                        </div>
                    )}
                    
                </div>
            </div>
        ))
    )
}

