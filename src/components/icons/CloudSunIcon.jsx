import { motion, useAnimation } from 'motion/react';
import { forwardRef, useImperativeHandle, useRef } from 'react';

export const CloudSunIcon = forwardRef((props, ref) => {
  const { className, size = 28, ...rest } = props;
  const cloudControls = useAnimation();
  const sunControls = useAnimation();
  const isControlledRef = useRef(false);

  useImperativeHandle(ref, () => {
    isControlledRef.current = true;
    return {
      startAnimation: () => {
        cloudControls.start('animate');
        sunControls.start('animate');
      },
      stopAnimation: () => {
        cloudControls.start('normal');
        sunControls.start('normal');
      },
    };
  });

  const sunPaths = [
    'M12 2v2',
    'm4.93 4.93 1.41 1.41',
    'M20 12h2',
    'm19.07 4.93-1.41 1.41',
    'M15.947 12.65a4 4 0 0 0-5.925-4.128',
  ];

  return (
    <div className={className} {...rest} ref={ref}>
      <svg
        fill="none"
        height={size}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        style={{ overflow: 'visible' }}
        viewBox="0 0 24 24"
        width={size}
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.g animate={cloudControls} initial="normal" variants={{ normal: { x: 0, y: 0 }, animate: { x: [-1, 1, -1, 1, 0], y: [-1, 1, -1, 1, 0], transition: { duration: 1, ease: 'easeInOut' } } }}>
          <path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z" />
        </motion.g>
        {sunPaths.map((d, index) => (
          <motion.path
            animate={sunControls}
            custom={index + 1}
            d={d}
            initial="normal"
            key={d}
            variants={{
              normal: { opacity: 1 },
              animate: { opacity: [0, 1], transition: { delay: index * 0.1, duration: 0.3 } },
            }}
          />
        ))}
      </svg>
    </div>
  );
});

CloudSunIcon.displayName = 'CloudSunIcon';
