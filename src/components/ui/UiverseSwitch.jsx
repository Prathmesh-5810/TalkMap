// From Uiverse.io by Galahhad - https://uiverse.io/Galahhad/heavy-dog-14
// MIT License, Copyright (c) https://mui.com/material-ui/react-switch/, Galahhad (Galahad)
import { useCallback, useState } from 'react';

export const UiverseSwitch = ({ checked = false, onChange, className }) => {
  const [isChecked, setIsChecked] = useState(checked);

  const handleChange = useCallback(() => {
    setIsChecked((prev) => {
      const next = !prev;
      onChange?.(next);
      return next;
    });
  }, [onChange]);

  const circleDiameter = 32;
  const circleInset = ((circleDiameter - 20) / 2) * -1;

  return (
    <label
      className={`ui-switch ${className || ''}`}
    >
      <input
        type="checkbox"
        checked={isChecked}
        onChange={handleChange}
        style={{ display: 'none' }}
      />
      <div className="slider" style={{ width: '48px', height: '20px' }}>
        <div
          className="circle"
          style={{
            top: circleInset,
            left: isChecked ? `calc(100% - ${circleDiameter}px)` : '0',
            width: `${circleDiameter}px`,
            height: `${circleDiameter}px`,
          }}
        />
      </div>
    </label>
  );
};
