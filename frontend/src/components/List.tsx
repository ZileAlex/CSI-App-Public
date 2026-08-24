import { Fragment, type ReactNode } from 'react';
import { Divider } from './Divider';

interface ListProps {
  children: ReactNode[];
}

export function List({ children }: ListProps) {
  return (
    <div>
      {children.map((child, index) => (
        <Fragment key={index}>
          {child}
          {index < children.length - 1 && <Divider />}
        </Fragment>
      ))}
    </div>
  );
}
