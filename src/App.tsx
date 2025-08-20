import { useEffect, useRef, useState } from "react";
import styled from "styled-components";

declare global {
  interface Window {
    puter: any;
  }
}

type Msg = { role: "user" | "assistant"; content: string };
type PuterMsg = { role: "user" | "assistant" | "system"; content: string };

export default function App() {
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", content: "Hi! Ask me anything. 🤖" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const next: Msg[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);

    try {
      const history: PuterMsg[] = next.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const resp: any = await window.puter.ai.chat(history);
      const reply: string = resp?.message?.content ?? "Hmm, no response.";
      setMessages([...next, { role: "assistant", content: reply }]);
    } catch (e) {
      console.error(e);
      setMessages([
        ...next,
        { role: "assistant", content: "Oops—something went wrong." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") send();
  };

  return (
    <Page>
      <Content>
      
      <Title>S AiChat</Title>
      <ChatBox>
        {messages.map((m, i) => (
          <Message key={i} $role={m.role}>
            <b>{m.role === "user" ? "You" : "AI"}:</b> {m.content}
          </Message>
        ))}
        <div ref={endRef} />
      </ChatBox>

      <InputRow>
        <TextInput
          placeholder="Type a message…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKey}
          disabled={loading}
        />
        <SendButton onClick={send} disabled={loading}>
          {loading ? "…" : "Send"}
        </SendButton>
      </InputRow>
      </Content>
    </Page>
  );
}

const Page = styled.div`
  height: 100vh; 
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-family: Inter, system-ui;
  padding: 0 16px;
`;

const Content = styled.div`
  width: 100%;
  max-width: 720px;c
  align-items: center;
`;

const Title = styled.h1`
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 12px;
  margin-top: 50px;
  text-align: center;
  justify-content
  display: inline-block;
  border-bottom: 2px solid #090909ff;
  padding-bottom: 1px;
`;

const ChatBox = styled.div`
  border: 1px solid #d1d5db;
  border-radius: 12px;
  min-height: 380px;
  padding: 16px;
  justify-content: center;
  background: #f3f4f6ff;
`;

const Message = styled.div<{ $role: "user" | "assistant" }>`
  margin: 8px 0;
  padding: 8px 10px;
  border-radius: 8px;
  white-space: pre-wrap;
  background: ${(props) =>
    props.$role === "user" ? "#e23d7c" : "#5b8cef"};
  color: white;
`;

const InputRow = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 12px;
`;

const TextInput = styled.input`
  flex: 1;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #d1d5db;
`;

const SendButton = styled.button`
  padding: 10px 14px;
  border-radius: 8px;
  border: 1px solid #1f2937;
  background: #2b67e8ff;
  color: white;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #20489eff;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

