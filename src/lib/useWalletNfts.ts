import { useCallback, useEffect, useMemo, useState } from "react";
import type { NftItem } from "../types";
import { fetchWalletNfts } from "./walletNfts";

interface WalletNftState {
  items: NftItem[];
  loading: boolean;
  error: Error | null;
  lastUpdated: number | null;
  refetch: () => Promise<void>;
}

export function useWalletNfts(address?: string | null): WalletNftState {
  const [items, setItems] = useState<NftItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [lastUpdated, setLastUpdated] = useState<number | null>(null);

  const fetchData = useCallback(async () => {
    if (!address) {
      setItems([]);
      setError(null);
      setLastUpdated(null);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const result = await fetchWalletNfts(address);
      setItems(result);
      setLastUpdated(Date.now());
    } catch (err) {
      setItems([]);
      setError(err instanceof Error ? err : new Error("Wallet NFT fetch failed"));
    } finally {
      setLoading(false);
    }
  }, [address]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const refetch = useMemo(() => fetchData, [fetchData]);

  return {
    items,
    loading,
    error,
    lastUpdated,
    refetch,
  };
}
