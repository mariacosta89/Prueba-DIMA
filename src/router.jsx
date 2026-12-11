// Enrutador mínimo (sin dependencias) para mantener la web ligera.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const BASE = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');

export function normalizePath(pathname) {
  let p = pathname.split('?')[0].split('#')[0];
  if (BASE && p.startsWith(BASE)) p = p.slice(BASE.length);
  if (!p.startsWith('/')) p = `/${p}`;
  p = p.replace(/\/+$/, '');
  return p || '/';
}

export const withBase = (to) => (to.startsWith('/') ? `${BASE}${to}` : to);

function parse(href) {
  const [pathAndQuery] = href.split('#');
  const [pathname, query = ''] = pathAndQuery.split('?');
  return { path: normalizePath(pathname), search: query ? `?${query}` : '' };
}

const RouterContext = createContext({ path: '/', search: '', navigate: () => {} });

export function Router({ url, children }) {
  const [loc, setLoc] = useState(() =>
    parse(url ?? (typeof window !== 'undefined' ? window.location.pathname + window.location.search : '/')),
  );

  useEffect(() => {
    const onPop = () => setLoc(parse(window.location.pathname + window.location.search));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback((to, { replace = false } = {}) => {
    const href = withBase(to);
    if (replace) window.history.replaceState(null, '', href);
    else window.history.pushState(null, '', href);
    setLoc(parse(href));
    window.scrollTo(0, 0);
  }, []);

  const value = useMemo(() => ({ ...loc, navigate }), [loc, navigate]);
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export const useRouter = () => useContext(RouterContext);

export function Link({ to, children, onClick, ...rest }) {
  const { navigate } = useRouter();
  const handle = (e) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (rest.target && rest.target !== '_self') return;
    e.preventDefault();
    navigate(to);
  };
  return (
    <a href={withBase(to)} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
