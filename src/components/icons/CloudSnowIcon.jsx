import { motion, useAnimation } from 'motion/react';
import { forwardRef, useImperativeHandle, useRef } from 'react';

export const CloudSnowIcon = forwardRef((props, ref) => {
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

  const snowflakePath = [
    { id: 'snowflake1', d: 'M8 15h.01' },
    { id: 'snowflake2', d: 'M8 19h.01' },
    { id: 'snowflake3', d: 'M12 17h.01' },
    { id: 'snowflake4', d: 'M12 21h.01' },
    { id: 'snowflake5', d: 'M16 15h.01' },
    { id: 'snowflake6', d: 'M16 19h.01' },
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
        viewBox="0 0 24 24"
        width={size}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
        <motion.g animate={controls} initial="normal" variants={{ animate: { transition: { staggerChildren: 0.3 } } }}>
          {snowflakePath.map((path) => (
            <motion.path
              d={path.d}
              key={path.id}
              variants={{
                normal: { opacity: 1 },
                animate: { opacity: [1, 0.3, 1], transition: { duration: 1.5, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' } },
              }}
            />
          ))}
        </motion.g>
      </svg>
    </div>
  );
});

CloudSnowIcon.displayName = 'CloudSnowIcon';
