function loadScript(url, options = {}) {
  const script = document.createElement('script');
  script.src = url;
  script.defer = true;
  script.async = true;

  if (options.onLoad) {
    script.onload = options.onLoad;
  }

  document.head.appendChild(script);
}

export default loadScript;
