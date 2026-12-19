import { motion, useAnimation } from 'motion/react';
import { forwardRef, useImperativeHandle, useRef } from 'react';

export const ConstructionIcon = forwardRef((props, ref) => {
  const { className, size = 28, ...rest } = props;
  const controls = useAnimation();
  const isControlledRef = useRef(false);

  useImperativeHandle(ref, () => {
    isControlledRef.current = true;
    return {
      startAnimation: () => controls.start('animate'),
      stopAnimation: () => controls.start('normal'),
    };
  });

  return (
    <div className={className} {...rest} ref={ref}>
      <svg
        fill="none"
        height={size}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        viewBox="0 0 24 24"
        width={size}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <motion.pattern
            animate={controls}
            height="14"
            id="stripes"
            initial="normal"
            patternUnits="userSpaceOnUse"
            variants={{
              normal: { x: 0 },
              animate: { x: [0, 6], transition: { duration: 1, ease: 'linear', repeat: Number.POSITIVE_INFINITY, repeatType: 'loop' } },
            }}
            width="6"
          >
            <path d="M-4 -2 L14 30" stroke="currentColor" strokeWidth="2" />
          </motion.pattern>
        </defs>
        <rect fill="url(#stripes)" height="8" rx="1" width="20" x="2" y="6" />
        <path d="M17 14v7" />
        <path d="M7 14v7" />
        <path d="M17 3v3" />
        <path d="M7 3v3" />
      </svg>
    </div>
  );
});

ConstructionIcon.displayName = 'ConstructionIcon';
