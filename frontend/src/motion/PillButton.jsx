import React from 'react';
import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  dark: 'pill-btn--dark',
  cobalt: 'pill-btn--cobalt',
  light: 'pill-btn--light',
  outline: 'pill-btn--outline',
};

export default function PillButton({
  as = 'a',
  variant = 'dark',
  className = '',
  children,
  ...props
}) {
  const classes = `pill-btn ${VARIANT_CLASSES[variant] || 'pill-btn--dark'}${className ? ' ' + className : ''}`;
  const inner = (
    <>
      <span className="pill-btn__bg" aria-hidden="true" />
      <span>{children}</span>
    </>
  );

  if (as === 'link') {
    return (
      <Link className={classes} {...props}>
        {inner}
      </Link>
    );
  }
  if (as === 'button') {
    return (
      <button type="button" className={classes} {...props}>
        {inner}
      </button>
    );
  }
  return (
    <a className={classes} {...props}>
      {inner}
    </a>
  );
}
