"use client"; // Required for hooks in Next.js App Router

import { useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import { usePathname, useSearchParams } from 'next/navigation';

const useCookie = (key, initialValue) => {
  const [value, setValue] = useState(() => {
    if (typeof window === 'undefined') return initialValue;

    const cookie = Cookies.get(key);
    if (cookie) {
      try {
        return JSON.parse(cookie);
      } catch {
        return cookie;
      }
    }
    return initialValue;
  });

  const pathname = usePathname();
  const searchParams = useSearchParams();

  const setCookie = (newValue, options = {}) => {
    setValue(newValue);

    const stringValue =
      typeof newValue === 'string' ? newValue : JSON.stringify(newValue);

    Cookies.set(key, stringValue, {
      expires: options.expires ?? 365,
      path: options.path ?? '/',
      ...options,
    });
  };

  const deleteCookie = (options = {}) => {
    setValue(undefined);
    Cookies.remove(key, {
      path: options.path ?? '/',
      ...options,
    });
  };

  useEffect(() => {
    const cookie = Cookies.get(key);
    if (cookie) {
      try {
        setValue(JSON.parse(cookie));
      } catch {
        setValue(cookie);
      }
    }
  }, [key, pathname, searchParams]);

  return {
    value,
    setCookie,
    deleteCookie,
  };
};

export default useCookie;
