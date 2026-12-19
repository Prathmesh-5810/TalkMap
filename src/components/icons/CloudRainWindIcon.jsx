import { motion, useAnimation } from 'motion/react';
import { forwardRef, useImperativeHandle, useRef } from 'react';

export const CloudRainWindIcon = forwardRef((props, ref) => {
  const { className, size = 24, ...rest } = props;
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
        <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
        <motion.g animate={controls} initial="normal" variants={{ animate: { transition: { staggerChildren: 0.2 } } }}>
          <motion.path d="m9.2 22 3-7" variants={{ normal: { opacity: 1 }, animate: { opacity: [1, 0.2, 1], transition: { duration: 1, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' } } } } />
          <motion.path d="m9 13-3 7" variants={{ normal: { opacity: 1 }, animate: { opacity: [1, 0.2, 1], transition: { duration: 1, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' } } } } />
          <motion.path d="m17 13-3 7" variants={{ normal: { opacity: 1 }, animate: { opacity: [1, 0.2, 1], transition: { duration: 1, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' } } } } />
        </motion.g>
      </svg>
    </div>
  );
});

CloudRainWindIcon.displayName = 'CloudRainWindIcon';
