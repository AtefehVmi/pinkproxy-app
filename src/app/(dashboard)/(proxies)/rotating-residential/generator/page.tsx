import { generatedPremiumResidential } from "@/services/Api";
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
  const state = searchparams.state ?? null;

  let location = country ?? "";
  if (location && state) {
    location = `${location}_${state}`;
    if (location && city) {
      location = `${location}_${city}`;
    }
  }
  let error;
  let proxies = [];
  const isEmpty = Object.keys(searchparams).length === 0;
  if (!isEmpty) {
    try {
      proxies = await generatedPremiumResidential({
        port: protocol,
        count: +count,
        format: format,
        location: location ?? "",
        rotation,
      });

      console.log(proxies);
    } catch (err) {
      console.log(err);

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
