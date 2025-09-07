import getWikiResults from "@/lib/getWikiResults";
import Item from "./components/Item";

interface Props {
  params: Promise<{
    searchTerm: string;
  }>;
}

export async function generateMetadata({ params }: Props) {
  const awaitedParams = await params;
  const searchTerm = awaitedParams.searchTerm;
  const displayTerm = searchTerm.replaceAll("20%", "");

  const wikiData: Promise<SearchResult> = getWikiResults(searchTerm);
  const data = await wikiData;

  if (!data?.query?.pages) {
    return {
      title: `${displayTerm} Not Found`,
    };
  }
  return {
    title: displayTerm,
    description: `Search results for ${displayTerm}`,
  };
}

export default async function Page({ params }: Props) {
  const awaitedParams = await params;
  const searchTerm = awaitedParams.searchTerm;
  const wikiData: Promise<SearchResult> = getWikiResults(searchTerm);
  const data = await wikiData;
  const results: Record<string, Result> | null = data.query?.pages ?? null;

  const content = (
    <main className="bg-slate-200 mx-auto max-w-lg py-1 min-h-screen">
      {results ? (
        Object.values(results).map((result) => {
          return <Item key={result.pageid} result={result} />;
        })
      ) : (
        <h2 className="p-2 text-xl">{`${searchTerm} Not Found`}</h2>
      )}
    </main>
  );
  return content;
}
