import { motion, useAnimation } from 'motion/react';
import { forwardRef, useImperativeHandle, useRef } from 'react';

export const MicIcon = forwardRef((props, ref) => {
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
        overflow="visible"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        viewBox="0 0 24 24"
        width={size}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12 19v3" />
        <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
        <motion.rect
          animate={controls}
          height="13"
          rx="3"
          variants={{
            normal: { y: 0 },
            animate: { y: [0, -3, 0, -2, 0], transition: { duration: 0.6, ease: 'easeInOut' } },
          }}
          width="6"
          x="9"
          y="2"
        />
      </svg>
    </div>
  );
});

MicIcon.displayName = 'MicIcon';
