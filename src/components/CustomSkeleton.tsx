import React from 'react';

type Props = {
  variant?: 'text' | 'rectangular' | 'circular';
  width?: string | number;
  height?: string | number;
  count?: number;
  spacing?: number;
};

const CustomSkeleton: React.FC<Props> = ({
  variant = 'text',
  width = '100%',
  height = '1rem',
  count = 1,
  spacing = 8,
}) => {
  const radiusClass =
    variant === 'circular'
      ? 'rounded-full'
      : variant === 'rectangular'
        ? 'rounded-none'
        : 'rounded-sm';

  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`animate-pulse bg-surface-subtle border border-rule ${radiusClass}`}
          style={{
            width,
            height,
            marginBottom: i < count - 1 ? spacing : 0,
          }}
        />
      ))}
    </>
  );
};

export default CustomSkeleton;
