import { supabase } from "./supabase";

export type StoreProduct = {
  id: string;
  title: string;
  description?: string | null;
  description?: string | null;
  price: number;
  currency: string;
  category: string;
  image: string | null;
  images: string[];
  etsy_url: string | null;
  active: boolean;
  sort_order: number;
};

export async function getActiveProducts(): Promise<StoreProduct[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("products")
    .select("id,title,price,currency,category,image,images,etsy_url,active,sort_order")
    .eq("active", true)
    .order("sort_order", { ascending: true });
  if (error) {
    console.error("Supabase product catalog load failed:", error.message);
    return [];
  }
  return (data ?? []) as StoreProduct[];
}
