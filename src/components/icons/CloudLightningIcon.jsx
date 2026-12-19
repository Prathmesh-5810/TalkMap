import { motion, useAnimation } from 'motion/react';
import { forwardRef, useImperativeHandle, useRef } from 'react';

export const CloudLightningIcon = forwardRef((props, ref) => {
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
        <path d="M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973" />
        <motion.path
          animate={controls}
          d="m13 12-3 5h4l-3 5"
          initial="normal"
          variants={{
            normal: { opacity: 1 },
            animate: { opacity: [1, 0.4, 1], transition: { duration: 1, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' } },
          }}
        />
      </svg>
    </div>
  );
});

CloudLightningIcon.displayName = 'CloudLightningIcon';
