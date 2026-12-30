const SITE_URL = 'https://royaledisplay.com';

export function setPageMetadata(
  title: string,
  description: string,
  image?: string,
  notFound = false,
) {
  document.title = title;
  const setMeta = (
    attribute: 'name' | 'property',
    key: string,
    value: string,
  ) => {
    let element = document.head.querySelector<HTMLMetaElement>(
      `meta[${attribute}="${key}"]`,
    );
    if (!element) {
      element = document.createElement('meta');
      element.setAttribute(attribute, key);
      document.head.append(element);
    }
    element.content = value;
  };
  setMeta('name', 'description', description);
  setMeta('property', 'og:title', title);
  setMeta('property', 'og:description', description);
  setMeta('name', 'twitter:title', title);
  setMeta('name', 'twitter:description', description);
  setMeta('name', 'robots', notFound ? 'noindex, follow' : 'index, follow');
  if (image) {
    setMeta('property', 'og:image', new URL(image, SITE_URL).href);
    setMeta('name', 'twitter:image', new URL(image, SITE_URL).href);
  }
  if (notFound) {
    document.head.querySelector('link[rel="canonical"]')?.remove();
  } else {
    const url = new URL(
      window.location.pathname.replace(/\/$/, '') || '/',
      SITE_URL,
    ).href;
    let canonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.append(canonical);
    }
    canonical.href = url;
    setMeta('property', 'og:url', url);
  }
}
