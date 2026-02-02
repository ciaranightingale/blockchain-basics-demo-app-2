export const renderMessageWithLinks = (message: string): React.ReactNode => {
  let result = message;

  // Handle various link patterns
  const linkPatterns = [
    { pattern: /(learn more about Zimbabwe's hyperinflation): (https?:\/\/[^\s]+)/g, prefix: 'LINK1' },
    { pattern: /(Learn more about threats to civil liberties): (https?:\/\/[^\s]+)/g, prefix: 'LINK2' },
    { pattern: /(mysterious deaths of political opponents): (https?:\/\/[^\s]+)/g, prefix: 'LINK3' },
    { pattern: /(Learn more about Nigeria's cash withdrawal policy): (https?:\/\/[^\s]+)/g, prefix: 'LINK4' },
  ];

  linkPatterns.forEach(({ pattern, prefix }) => {
    result = result.replace(pattern, (_, linkText, url) => `${prefix}:${linkText}|${url}`);
  });

  // Split and render
  const parts = result.split(/(LINK[1-4]:[^|]+\|[^\s]+)/g);

  return parts.map((part, index) => {
    const linkMatch = part.match(/LINK[1-4]:([^|]+)\|(.+)/);
    if (linkMatch) {
      const linkText = linkMatch[1];
      const url = linkMatch[2];

      return (
        <a
          key={index}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 dark:text-blue-400 hover:underline"
        >
          {linkText}
        </a>
      );
    }
    return part;
  });
};
