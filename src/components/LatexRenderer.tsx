import React, { useEffect, useRef } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

interface LatexRendererProps {
  text: string;
  className?: string;
}

const LatexRenderer: React.FC<LatexRendererProps> = ({ text, className }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      // Find all $...$ patterns
      const parts = text.split(/(\$.*?\$)/g);
      containerRef.current.innerHTML = '';
      
      parts.forEach(part => {
        if (part.startsWith('$') && part.endsWith('$')) {
          const math = part.slice(1, -1);
          const span = document.createElement('span');
          try {
            katex.render(math, span, {
              throwOnError: false,
              displayMode: false
            });
            containerRef.current?.appendChild(span);
          } catch (e) {
            const textNode = document.createTextNode(part);
            containerRef.current?.appendChild(textNode);
          }
        } else {
          const textNode = document.createTextNode(part);
          containerRef.current?.appendChild(textNode);
        }
      });
    }
  }, [text]);

  return <div ref={containerRef} className={className} />;
};

export default LatexRenderer;
