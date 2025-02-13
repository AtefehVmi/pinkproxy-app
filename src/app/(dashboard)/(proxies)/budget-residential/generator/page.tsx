import { generateBudgetResidential } from "@/services/residential";
import AutoTopup from "./AutoTopup";
import ProxyAccess, { GeneratorSearchParams } from "./ProxyAccess";
import ProxyList from "./ProxyList";

export default async function Generator({
  searchParams,
}: {
  searchParams: Promise<GeneratorSearchParams>;
}) {
  const searchparams = await searchParams;
  const protocol = searchparams.protocol ?? "http|https";
  const rotation = searchparams.rotation ?? "random";
  const country = searchparams.country ?? null;
  const count = searchparams.count ?? 1;
  const format = searchparams.format ?? "host:port:user:pass";
  const city = searchparams.city ?? null;
  const lifetime = searchparams.lifetime
    ? parseInt(searchparams.lifetime ?? "1")
    : 1;

  let location = country ?? "";
  if (location && city) {
    location = `${location}-city-${city}`;
  }

  const isEmpty = Object.keys(searchparams).length === 0;

  let proxies = [];
  let error;
  if (!isEmpty) {
    try {
      proxies = await generateBudgetResidential({
        port: protocol,
        count: +count,
        format: format,
        location: location ?? "",
        rotation,
        lifetime: lifetime,
      });
    } catch {
      error = "Something unexpected happened!";
    }
    if (proxies.error) {
      if (proxies.message) {
        error = proxies.message;
      } else {
        error = "Something unexpected happened!";
      }
    }
  }

  return (
    <>
      <ProxyAccess proxies={proxies} error={error} />
      <ProxyList className="mt-10" {...searchparams} proxies={proxies} />
      <AutoTopup className="mt-10" />
    </>
  );
}
