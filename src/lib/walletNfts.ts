import type { NftItem, NftSource, Rarity, TokenStandard } from "../types";
import { RARITY_BASELINE } from "./ev";

const INDEXER_URL = import.meta.env.VITE_MONAD_INDEXER_URL;
const INDEXER_API_KEY = import.meta.env.VITE_MONAD_INDEXER_API_KEY;
const DEFAULT_CHAIN_ID = Number(import.meta.env.VITE_MONAD_CHAIN_ID || 0);

interface IndexerNftEntry {
  contractAddress?: string;
  contract_address?: string;
  tokenId?: string | number;
  token_id?: string | number;
  tokenStandard?: string;
  token_standard?: string;
  quantity?: number;
  amount?: number;
  chainId?: number;
  chain_id?: number;
  name?: string;
  image?: string;
  metadata?: Record<string, any>;
  attributes?: Array<{ trait_type?: string; value?: string }>;
  rarity?: string;
  collectionName?: string;
  collection_name?: string;
  tokenUri?: string;
  token_uri?: string;
  estimatedValueMon?: number;
  estimated_value_mon?: number;
}

function normalizeStandard(value?: string): TokenStandard {
  if (!value) return "unknown";
  const normalized = value.toLowerCase();
  if (normalized.includes("1155")) return "erc1155";
  if (normalized.includes("721")) return "erc721";
  return "unknown";
}

const rarityOrder: Rarity[] = ["legendary", "epic", "rare", "uncommon", "common"];

function normalizeRarity(entry?: unknown): Rarity {
  if (typeof entry === "string") {
    const normalized = entry.toLowerCase();
    const match = rarityOrder.find((rarity) => normalized.includes(rarity));
    if (match) {
      return match;
    }
  }
  return "common";
}

function extractRarityFromMetadata(metadata?: Record<string, any>): Rarity {
  if (!metadata) return "common";
  if (metadata.rarity) {
    return normalizeRarity(metadata.rarity);
  }
  const attributes = metadata.attributes as IndexerNftEntry["attributes"];
  if (Array.isArray(attributes)) {
    const rarityAttribute = attributes.find((attribute) => {
      const key = attribute?.trait_type?.toLowerCase();
      return key === "rarity" || key === "tier";
    });
    if (rarityAttribute?.value) {
      return normalizeRarity(String(rarityAttribute.value));
    }
  }
  return "common";
}

function ensureHttpProtocol(url?: string): string | undefined {
  if (!url) return undefined;
  if (url.startsWith("ipfs://")) {
    return url.replace("ipfs://", "https://ipfs.io/ipfs/");
  }
  return url;
}

function mapIndexerEntryToNft(entry: IndexerNftEntry, index: number): NftItem | null {
  const contractAddress = entry.contractAddress || entry.contract_address;
  const tokenIdValue = entry.tokenId ?? entry.token_id;

  if (!contractAddress || tokenIdValue === undefined || tokenIdValue === null) {
    return null;
  }

  const tokenId = String(tokenIdValue);
  const metadata = entry.metadata as Record<string, any> | undefined;
  const rarity = extractRarityFromMetadata(metadata) ?? normalizeRarity(entry.rarity);
  const name = metadata?.name || entry.name || `${entry.collectionName || entry.collection_name || "NFT"} #${tokenId}`;
  const image = ensureHttpProtocol(metadata?.image || entry.image) || "https://images.pexels.com/photos/956999/milky-way-starry-sky-night-sky-star-956999.jpeg?auto=compress&cs=tinysrgb&w=400";
  const estimatedValue = entry.estimatedValueMon ?? entry.estimated_value_mon ?? RARITY_BASELINE[rarity];
  const quantity = entry.quantity ?? entry.amount ?? 1;

  const nftSource: NftSource = "wallet";

  const nft: NftItem = {
    id: `${contractAddress.toLowerCase()}-${tokenId}`,
    name,
    image,
    rarity,
    estValueMon: typeof estimatedValue === "number" ? Math.max(estimatedValue, RARITY_BASELINE[rarity]) : RARITY_BASELINE[rarity],
    contractAddress,
    tokenId,
    tokenStandard: normalizeStandard(entry.tokenStandard || entry.token_standard),
    chainId: entry.chainId ?? entry.chain_id ?? DEFAULT_CHAIN_ID,
    quantity,
    metadataUri: entry.tokenUri || entry.token_uri,
    source: nftSource,
  };

  return nft;
}

function dedupeNfts(items: NftItem[]): NftItem[] {
  const seen = new Map<string, NftItem>();
  items.forEach((item) => {
    seen.set(item.id, item);
  });
  return Array.from(seen.values());
}

export async function fetchWalletNfts(address: string): Promise<NftItem[]> {
  if (!address) {
    return [];
  }

  if (!INDEXER_URL) {
    console.warn("VITE_MONAD_INDEXER_URL not set. Wallet NFTs cannot be fetched.");
    return [];
  }

  const endpoint = `${INDEXER_URL.replace(/\/$/, "")}/wallets/${address}/nfts`;
  const headers: Record<string, string> = {
    Accept: "application/json",
  };

  if (INDEXER_API_KEY) {
    headers.Authorization = `Bearer ${INDEXER_API_KEY}`;
  }

  try {
    const response = await fetch(endpoint, { headers });

    if (!response.ok) {
      throw new Error(`Indexer request failed with status ${response.status}`);
    }

    const payload = await response.json();
    const entries: IndexerNftEntry[] =
      (Array.isArray(payload) ? payload : payload?.data || payload?.items || payload?.assets || payload?.nfts || []) ?? [];

    const mapped = entries
      .map((entry, index) => mapIndexerEntryToNft(entry, index))
      .filter((item): item is NftItem => Boolean(item));

    return dedupeNfts(mapped);
  } catch (error) {
    console.error("Failed to fetch wallet NFTs:", error);
    throw error instanceof Error ? error : new Error("Unknown wallet NFT fetch error");
  }
}
