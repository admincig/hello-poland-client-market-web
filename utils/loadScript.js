function loadScript(url, onLoad) {
  const script = document.createElement('script');
  script.src = url;
  script.defer = true;
  script.async = true;

  if (onLoad) {
    script.onload = onLoad;
  }

  document.head.appendChild(script);
}

export default loadScript;
