"use client";

export default function HoverLinks({ text }: { text: string }) {
  return (
    <div className="hover-link" data-cursor="disable">
      <div className="hover-in">
        {text} <div>{text}</div>
      </div>
    </div>
  );
}
