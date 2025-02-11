import AutoTopup from "./AutoTopup";
import ProxyAccess, { GeneratorSearchParams } from "./ProxyAccess";
import ProxyList from "./ProxyList";

export default async function Generator({
  searchParams,
}: {
  searchParams: Promise<GeneratorSearchParams>;
}) {
  const searchparams = await searchParams;

  return (
    <>
      <ProxyAccess />
      <ProxyList className="mt-10" {...searchparams} />
      <AutoTopup className="mt-10" />
    </>
  );
}
