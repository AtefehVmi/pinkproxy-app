type Params = { [key: string]: string };

export default function extractParamsFromPathname<T = Params>(pathname: string, routePattern: string): T | null {
  // Convert the route pattern to a regex string
  const regexString = routePattern.replace(/:\w+/g, '([^/]+)');
  const regex = new RegExp(`^${regexString}$`);

  // Match the pathname against the regex
  const match = pathname.match(regex);

  if (!match) {
    return null; // No match found
  }

  // Extract the parameter names from the route pattern
  const paramNames = (routePattern.match(/:\w+/g) || []).map(name => name.slice(1));

  // Create an object with the extracted parameters
  const params: Params = {};
  paramNames.forEach((name, index) => {
    params[name] = match[index + 1];
  });

  return params as T;
};