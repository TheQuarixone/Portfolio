import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
}

const Character = ({ char, progress, range }: { char: string, progress: MotionValue<number>, range: [number, number] }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);
  
  return (
    <span className="relative inline-block">
      <span className="invisible">{char}</span>
      <motion.span style={{ opacity }} className="absolute left-0 top-0">
        {char}
      </motion.span>
    </span>
  );
};

export const AnimatedText = ({ text, className = "" }: AnimatedTextProps) => {
  const element = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: element,
    offset: ['start 0.8', 'end 0.2']
  });

  const words = text.split(" ");
  let totalChars = text.length;
  let charCount = 0;

  return (
    <p ref={element} className={className}>
      {words.map((word, i) => {
        const chars = word.split("");
        const wordElement = (
          <span key={i} className="inline-block mr-[0.25em]">
            {chars.map((char, j) => {
              const start = charCount / totalChars;
              charCount++;
              const end = charCount / totalChars;
              return (
                <Character key={j} char={char} progress={scrollYProgress} range={[start, end]} />
              );
            })}
          </span>
        );
        charCount++; // for the space
        return wordElement;
      })}
    </p>
  );
};
