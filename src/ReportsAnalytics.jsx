import { useEffect, useMemo, useState } from "react";
import { BarChart3, Download, RefreshCw, IndianRupee, ShoppingBag, TrendingUp, Package, CalendarDays } from "lucide-react";
import "./ReportsAnalytics.css";

const ORDER_KEY = "Varahaa Boutique & Fancy_demo_orders_v1";
const readOrders = () => { try { const data = JSON.parse(localStorage.getItem(ORDER_KEY) || "[]"); return Array.isArray(data) ? data : []; } catch { return []; } };
const money = (value) => `₹${Number(value || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
const csvCell = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`;

export default function ReportsAnalytics() {
  const [orders, setOrders] = useState(readOrders);
  const [period, setPeriod] = useState("30");
  const [refreshedAt, setRefreshedAt] = useState(new Date());
  useEffect(() => { const sync = () => { setOrders(readOrders()); setRefreshedAt(new Date()); }; window.addEventListener("storage", sync); window.addEventListener("focus", sync); return () => { window.removeEventListener("storage", sync); window.removeEventListener("focus", sync); }; }, []);
  const filteredOrders = useMemo(() => {
    if (period === "all") return orders;
    const cutoff = new Date(); cutoff.setDate(cutoff.getDate() - Number(period));
    return orders.filter(order => { const date = new Date(order.createdAt); return !Number.isNaN(date.getTime()) && date >= cutoff; });
  }, [orders, period]);
  const metrics = useMemo(() => {
    const revenue = filteredOrders.reduce((sum, order) => sum + Number(order.total || 0), 0);
    const units = filteredOrders.reduce((sum, order) => sum + (order.items || []).reduce((n, item) => n + Number(item.qty || 0), 0), 0);
    const products = {};
    filteredOrders.forEach(order => (order.items || []).forEach(item => { const key = item.name || "Unnamed product"; if (!products[key]) products[key] = { name: key, units: 0, revenue: 0 }; products[key].units += Number(item.qty || 0); products[key].revenue += Number(item.price || 0) * Number(item.qty || 0); }));
    const daily = {};
    filteredOrders.forEach(order => { const date = new Date(order.createdAt); if (Number.isNaN(date.getTime())) return; const key = date.toLocaleDateString("en-IN", { day: "2-digit", month: "short" }); daily[key] = (daily[key] || 0) + Number(order.total || 0); });
    return { revenue, count: filteredOrders.length, units, average: filteredOrders.length ? revenue / filteredOrders.length : 0, topProducts: Object.values(products).sort((a,b) => b.units-a.units).slice(0,5), daily: Object.entries(daily).slice(-7) };
  }, [filteredOrders]);
  const maxDaily = Math.max(1, ...metrics.daily.map(([, value]) => value));
  const exportCsv = () => { const rows = [["Order ID","Date","Customer","Email","Payment","Items","Total"] , ...filteredOrders.map(o => [o.id, o.createdAt, o.customer?.name || o.customer?.fullName || "", o.customer?.email || "", o.payment || "", (o.items || []).reduce((n,i)=>n+Number(i.qty||0),0), o.total || 0])]; const csv = rows.map(row => row.map(csvCell).join(",")).join("\n"); const url = URL.createObjectURL(new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" })); const link = document.createElement("a"); link.href = url; link.download = "Varahaa Boutique & Fancy-sales-report.csv"; link.click(); URL.revokeObjectURL(url); };
  return <main className="Varahaa Boutique & Fancy-reports">
    <header className="reports-heading"><div><span className="reports-eyebrow">BUSINESS OVERVIEW</span><h1>Reports & Analytics</h1><p>Track sales performance and understand your store's demo order activity.</p></div><div className="reports-controls"><label><CalendarDays size={16}/><select value={period} onChange={e=>setPeriod(e.target.value)}><option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="90">Last 90 days</option><option value="all">All time</option></select></label><button onClick={()=>{setOrders(readOrders());setRefreshedAt(new Date());}}><RefreshCw size={15}/> Refresh</button><button className="reports-export" onClick={exportCsv}><Download size={15}/> Export CSV</button></div></header>
    <section className="reports-metrics"><article><span><IndianRupee size={17}/> Total sales</span><strong>{money(metrics.revenue)}</strong><small>Based on {metrics.count} orders</small></article><article><span><ShoppingBag size={17}/> Orders</span><strong>{metrics.count}</strong><small>Orders in selected period</small></article><article><span><TrendingUp size={17}/> Average order value</span><strong>{money(metrics.average)}</strong><small>Sales divided by orders</small></article><article><span><Package size={17}/> Items sold</span><strong>{metrics.units}</strong><small>Total product quantity</small></article></section>
    <section className="reports-grid"><article className="reports-panel sales-panel"><div className="reports-panel-head"><div><h2>Sales overview</h2><p>Daily sales from orders in the selected period</p></div><BarChart3 size={20}/></div>{metrics.daily.length ? <div className="sales-bars">{metrics.daily.map(([day,value])=><div className="sales-bar-item" key={day}><div className="sales-bar-track"><div className="sales-bar-fill" style={{height:`${Math.max(5,(value/maxDaily)*100)}%`}} title={money(value)} /></div><b>{money(value)}</b><span>{day}</span></div>)}</div> : <div className="reports-empty"><BarChart3 size={30}/><b>No sales data yet</b><span>Place a demo order to populate this chart.</span></div>}</article>
    <article className="reports-panel"><div className="reports-panel-head"><div><h2>Top-selling products</h2><p>Ranked by quantity sold</p></div><Package size={20}/></div>{metrics.topProducts.length ? <div className="top-products">{metrics.topProducts.map((p,index)=><div className="top-product-row" key={p.name}><span className="top-product-rank">0{index+1}</span><div><b>{p.name}</b><small>{p.units} units sold</small></div><strong>{money(p.revenue)}</strong></div>)}</div> : <div className="reports-empty"><Package size={30}/><b>No product sales yet</b><span>Product performance will appear after orders.</span></div>}</article></section>
    <section className="reports-panel reports-orders"><div className="reports-panel-head"><div><h2>Recent orders</h2><p>Latest orders included in this report</p></div><span className="reports-count">{filteredOrders.length} orders</span></div>{filteredOrders.length ? <div className="reports-table-wrap"><table><thead><tr><th>ORDER</th><th>DATE</th><th>CUSTOMER</th><th>ITEMS</th><th>PAYMENT</th><th>TOTAL</th></tr></thead><tbody>{filteredOrders.slice(0,10).map(order=><tr key={order.id}><td>#{order.id}</td><td>{order.createdAt ? new Date(order.createdAt).toLocaleDateString("en-IN") : "—"}</td><td>{order.customer?.name || order.customer?.fullName || "Guest customer"}</td><td>{(order.items||[]).reduce((n,i)=>n+Number(i.qty||0),0)}</td><td>{order.payment || "—"}</td><td><b>{money(order.total)}</b></td></tr>)}</tbody></table></div> : <div className="reports-empty"><ShoppingBag size={30}/><b>No orders in this period</b><span>Try another date range or place a demo order.</span></div>}</section>
    <footer className="reports-footnote">Updated {refreshedAt.toLocaleTimeString("en-IN")} · Reports use browser demo order data. Backend reporting will be connected during Spring Boot integration.</footer>
  </main>;
}
