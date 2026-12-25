import { useEffect, useState } from "react";
import { Dialog, DialogTitle, Pagination } from "@mui/material";
import { FiAlertTriangle, FiX } from "react-icons/fi";
import axiosInstance from "../apiinstance/apiUrl";
import Apilist from "../apiinstance/Apilist";
import { useAppSelector } from "../redux/store";

type StockItem = {
  _id: string;
  productName: string;
  productCode?: string;
  productCategory?: string;
  stock: number;
};

type StockPage = {
  products: StockItem[];
  total: number;
  totalPages: number;
};

const storeDate = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata" });
const today = () => storeDate.format(new Date());

export default function DailyStockAlert() {
  const userId = useAppSelector(state => state.tokenSlice.token?.logeduser?._id);
  return userId ? <StockNotice key={userId} storageKey={`daily-stock:${userId}`} /> : null;
}

function StockNotice({ storageKey }: { storageKey: string }) {
  const [closed, setClosed] = useState(() => localStorage.getItem(storageKey) === today());
  const [page, setPage] = useState(1);
  const [result, setResult] = useState<StockPage>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (closed) return;
    const controller = new AbortController();
    const { signal } = controller;
    function syncDismissal(event: StorageEvent) {
      if (event.key === storageKey && event.newValue === today()) setClosed(true);
    }
    window.addEventListener("storage", syncDismissal);

    async function load() {
      setLoading(true);
      setError(false);
      try {
        const { data } = await axiosInstance.post<StockPage>(Apilist.productList, {
          lowStock: true, sortBy: "stock", sortOrder: "asc", page, limit: 10,
        }, { signal });
        if (signal.aborted) return;
        if (data.total === 0) {
          localStorage.setItem(storageKey, today());
          setClosed(true);
        } else if (page > data.totalPages) {
          setPage(data.totalPages);
        } else {
          setResult(data);
        }
      } catch {
        if (!signal.aborted) setError(true);
      } finally {
        if (!signal.aborted) setLoading(false);
      }
    }
    void load();
    return () => {
      controller.abort();
      window.removeEventListener("storage", syncDismissal);
    };
  }, [closed, page, storageKey]);

  function dismiss() {
    setClosed(true);
    localStorage.setItem(storageKey, today());
  }

  if (closed || !result) return null;

  return (
    <Dialog open onClose={dismiss} fullWidth maxWidth="sm" aria-labelledby="stock-title"
      slotProps={{ paper: { sx: { borderRadius: 4, m: 2, width: "calc(100% - 32px)" } } }}>
      <div className="flex items-start gap-3 bg-amber-50 p-5 text-amber-950">
        <FiAlertTriangle className="mt-1 shrink-0 text-2xl text-amber-700" />
        <div className="flex-1">
          <DialogTitle id="stock-title" sx={{ p: 0, fontWeight: 700 }}>Low stock warning</DialogTitle>
          <p className="text-sm">
            {result.total} {result.total === 1 ? "product has" : "products have"} fewer than 10 units left.
            Restock sold-out items first.
          </p>
        </div>
        <button aria-label="Close stock warning" onClick={dismiss} className="cursor-pointer rounded-full p-2 hover:bg-amber-100">
          <FiX size={20} />
        </button>
      </div>
      <div key={page} className="min-h-0 overflow-y-auto px-5" aria-live="polite">
        {loading ? <p className="py-6">Loading stock…</p> : error ? (
          <p className="py-6 text-red-700">Couldn’t load this page. Select another page to continue.</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {result.products.map(item => (
              <li key={item._id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0 wrap-anywhere">
                  <p className="text-sm font-semibold text-slate-900">{item.productName}</p>
                  <p className="text-xs text-slate-500">{[item.productCode, item.productCategory].filter(Boolean).join(" · ")}</p>
                </div>
                <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${
                  item.stock <= 0 ? "bg-red-100 text-red-800" : "bg-amber-100 text-amber-900"
                }`}>
                  {item.stock <= 0 ? "Out of stock" : `${item.stock} left`}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 p-4">
        {result.totalPages > 1 && (
          <Pagination size="small" siblingCount={0} count={result.totalPages} page={page}
            onChange={(_, next) => setPage(next)} disabled={loading} />
        )}
        <button onClick={dismiss} className="cursor-pointer rounded-xl bg-emerald-800 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-900">
          Dismiss for today
        </button>
      </div>
    </Dialog>
  );
}
