"use client";
import {useEffect, useState, type FormEvent, type MouseEvent} from "react";
import {Search} from "lucide-react";
import {properties} from "../data/editorial";

const empty = {city:"", type:"", budget:""};
const tabs = ["All","Sale","Rent"] as const;
const cities = [...new Set(properties.map(home=>home.place.split(",")[0]))].sort();
const budgets = [["7500","Up to $7,500 CAD"],["5000000","Up to $5 million CAD"],["7000000","Up to $7 million CAD"]];

export function usePropertySearch() {
  const [tab,setTab] = useState<(typeof tabs)[number]>("All");
  const [draft,setDraft] = useState(empty);
  const [filters,setFilters] = useState(empty);
  const [saved,setSaved] = useState<string[]>([]);
  const [showSaved,setShowSaved] = useState(false);

  useEffect(()=>{
    const frame = requestAnimationFrame(()=>{
      try {
        const previous: unknown = JSON.parse(localStorage.getItem("alder-vale-favorites") ?? "[]");
        if (Array.isArray(previous)) setSaved(previous.filter((name):name is string=>typeof name === "string"));
      } catch {}
    });
    function neighbourhood(event: globalThis.MouseEvent) {
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[data-city]');
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      const city = link.dataset.city ?? "";
      const next = {...empty,city};
      setDraft(next);
      setFilters(next);
      setTab("All");
      setShowSaved(false);
      document.getElementById("properties")?.scrollIntoView();
    }
    document.addEventListener("click",neighbourhood);
    return ()=>{
      cancelAnimationFrame(frame);
      document.removeEventListener("click",neighbourhood);
    };
  },[]);

  const results = properties.filter(home=>(
    (tab === "All" || tab === home.kind) &&
    (!filters.city || home.place.split(",")[0] === filters.city) &&
    (!filters.type || home.type === filters.type) &&
    (!filters.budget || home.price <= Number(filters.budget)) &&
    (!showSaved || saved.includes(home.name))
  ));

  function toggle(name:string) {
    const next = saved.includes(name) ? saved.filter(item=>item !== name) : [...saved,name];
    setSaved(next);
    try { localStorage.setItem("alder-vale-favorites",JSON.stringify(next)); } catch {}
  }

  return {tab,setTab,draft,setDraft,filters,setFilters,saved,showSaved,setShowSaved,results,toggle};
}

export function PropertySearch({search}: {search:ReturnType<typeof usePropertySearch>}) {
  function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    search.setFilters(search.draft);
  }
  function reset(event:MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    search.setDraft(empty);
    search.setFilters(empty);
    search.setTab("All");
    search.setShowSaved(false);
  }
  return <div className="search-panel">
    <form className="search-form" onSubmit={submit} aria-label="Search properties">
      <label>Location<select value={search.draft.city} onChange={event=>search.setDraft({...search.draft,city:event.target.value})}><option value="">All locations</option>{cities.map(city=><option key={city}>{city}</option>)}</select></label>
      <label>Property type<select value={search.draft.type} onChange={event=>search.setDraft({...search.draft,type:event.target.value})}><option value="">Any type</option>{["House","Condo","Townhouse"].map(type=><option key={type}>{type}</option>)}</select></label>
      <label>Maximum price<select value={search.draft.budget} onChange={event=>search.setDraft({...search.draft,budget:event.target.value})}><option value="">Any budget</option>{budgets.map(([value,label])=><option key={value} value={value}>{label}</option>)}</select></label>
      <button className="button solid" type="submit"><Search size={17}/> Search homes</button>
    </form>
    <div className="listing-controls">
      <div className="listing-tabs" role="group" aria-label="Listing category">{tabs.map(tab=><button type="button" aria-pressed={tab === search.tab} key={tab} onClick={()=>search.setTab(tab)}>{tab === "All" ? "All" : `For ${tab}`}</button>)}</div>
      <button type="button" aria-pressed={search.showSaved} onClick={()=>search.setShowSaved(!search.showSaved)}>Saved ({search.saved.length})</button>
      <button type="button" onClick={reset}>Reset</button>
      <span role="status">{search.results.length} {search.results.length === 1 ? "home" : "homes"}</span>
    </div>
  </div>;
}
