
import { useState } from "react";
import {
  LayoutDashboard, Map as MapIcon, Truck, Fuel, Route,
  Activity, Settings, Bell, Search, Zap, Navigation,
  Clock, TrendingDown, Menu, Gauge, RefreshCw,
  AlertTriangle, CheckCircle2, MapPin, ArrowRight,
  BarChart3, Radio, Timer, Package
} from "lucide-react";

import {
  MapContainer, TileLayer, Marker, Popup, Polyline
} from "react-leaflet";

import "leaflet/dist/leaflet.css";
import L from "leaflet";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

const locations = [
  { name: "Warehouse", position: [17.7231, 83.3012] },
  { name: "Delivery 01", position: [17.728, 83.315] },
  { name: "Delivery 02", position: [17.735, 83.325] },
  { name: "Delivery 03", position: [17.745, 83.31] },
  { name: "Delivery 04", position: [17.715, 83.29] },
  { name: "Delivery 05", position: [17.705, 83.315] },
  { name: "Delivery 06", position: [17.755, 83.335] },
];

const vehicles = [
  {
    id: "VH-01",
    name: "Vehicle 01",
    status: "Active",
    fuel: "12.4 L",
    distance: "42.8 km",
    color: "#38bdf8",
    progress: 80,
    driver: "Driver 01",
  },
  {
    id: "VH-02",
    name: "Vehicle 02",
    status: "Active",
    fuel: "9.8 L",
    distance: "35.2 km",
    color: "#a78bfa",
    progress: 65,
    driver: "Driver 02",
  },
  {
    id: "VH-03",
    name: "Vehicle 03",
    status: "Standby",
    fuel: "0 L",
    distance: "0 km",
    color: "#34d399",
    progress: 0,
    driver: "Driver 03",
  },
];

function StatCard({ icon: Icon, label, value, sub, color }) {
  return (
    <div className="min-h-[190px] rounded-2xl border border-slate-700/70 bg-gradient-to-br from-[#17243a] to-[#111a2b] p-6 transition hover:-translate-y-1 hover:border-blue-500/50">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-slate-300">{label}</span>
        <div className="rounded-xl p-3" style={{ backgroundColor: `${color}20` }}>
          <Icon size={27} color={color} />
        </div>
      </div>
      <h2 className="mt-6 text-4xl font-extrabold text-white">{value}</h2>
      <p className="mt-2 text-xs text-slate-400">{sub}</p>
    </div>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div>
      <p className="text-xs font-bold tracking-widest text-blue-400">{eyebrow}</p>
      <h1 className="mt-2 text-3xl font-extrabold">{title}</h1>
      <p className="mt-2 text-sm text-slate-400">{description}</p>
    </div>
  );
}

function RouteMap({ trafficMode }) {
  const normalRoute = [
    locations[0].position,
    locations[2].position,
    locations[1].position,
    locations[6].position,
    locations[3].position,
    locations[0].position,
  ];

  const trafficRoute = [
    locations[0].position,
    locations[1].position,
    locations[3].position,
    locations[5].position,
    locations[4].position,
    locations[0].position,
  ];

  return (
    <div className="h-[420px] overflow-hidden rounded-xl">
      <MapContainer
        center={[17.728, 83.31]}
        zoom={13}
        scrollWheelZoom
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Polyline
          positions={trafficMode ? trafficRoute : normalRoute}
          pathOptions={{
            color: trafficMode ? "#f97316" : "#38bdf8",
            weight: 5,
          }}
        />

        {locations.map((location) => (
          <Marker key={location.name} position={location.position}>
            <Popup>{location.name}</Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

function DashboardPage({
  fuel, distance, optimized, trafficMode,
  fuelSaved, optimizing, onOptimize, onTraffic, onReset
}) {
  return (
    <div className="space-y-8">
      <section className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
        <div>
          <p className="text-sm font-semibold text-blue-400">
            QUANTUM-CLASSICAL ROUTING SYSTEM
          </p>
          <h1 className="mt-2 text-3xl font-extrabold md:text-4xl">
            Optimize Smarter. <span className="text-blue-400">Drive Greener.</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-400">
            Monitor delivery operations, adapt to traffic and improve estimated
            fuel efficiency.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button onClick={onReset} className="flex items-center gap-2 rounded-xl border border-slate-700 bg-[#111a2b] px-4 py-3 text-sm">
            <RefreshCw size={16} /> Reset Demo
          </button>
          <button onClick={onOptimize} disabled={optimizing} className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold hover:bg-blue-500 disabled:opacity-60">
            <Zap size={16} /> {optimizing ? "Optimizing..." : "Optimize Routes"}
          </button>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-[#111a2b] p-5">
        <div className="flex items-center gap-3">
          <span className="h-3 w-3 rounded-full bg-emerald-400" />
          <div>
            <p className="text-sm font-bold">System Operational</p>
            <p className="text-xs text-slate-500">Demo environment · Vizag network</p>
          </div>
        </div>
        <span className="text-xs text-slate-400">Sample simulation</span>
      </div>

      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Truck} label="Total Vehicles" value="03" sub="Fleet availability" color="#38bdf8" />
        <StatCard icon={Package} label="Delivery Stops" value="15" sub="Sample deliveries" color="#a78bfa" />
        <StatCard icon={Fuel} label="Estimated Fuel" value={`${fuel.toFixed(1)} L`} sub="Illustrative estimate" color="#34d399" />
        <StatCard icon={Route} label="Total Distance" value={`${distance.toFixed(1)} km`} sub="Illustrative distance" color="#fbbf24" />
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#111a2b] xl:col-span-2">
          <div className="flex items-center justify-between p-5">
            <div>
              <h3 className="font-bold">Live Route Overview</h3>
              <p className="mt-1 text-xs text-slate-500">Sample network · Visakhapatnam</p>
            </div>
            <span className="rounded-lg bg-emerald-500/10 px-3 py-2 text-xs text-emerald-400">Route Preview</span>
          </div>
          <RouteMap trafficMode={trafficMode} />
          <div className="flex flex-wrap gap-5 p-4 text-xs text-slate-400">
            <span>🔵 Normal route</span>
            <span>🟠 Traffic affected route</span>
            <span>📍 Delivery locations</span>
          </div>
        </div>

        <div className="space-y-5 rounded-2xl border border-slate-800 bg-[#111a2b] p-5">
          <h3 className="font-bold">Route Intelligence</h3>
          <div className="rounded-xl bg-[#0c1423] p-4">
            <p className="text-xs text-slate-400">Optimization Status</p>
            <p className="mt-2 font-bold">{optimized ? "Optimization Complete" : "Ready to Optimize"}</p>
          </div>
          <div className="rounded-xl bg-[#0c1423] p-4">
            <p className="text-xs text-slate-400">Traffic Conditions</p>
            <p className="mt-2 font-bold">{trafficMode ? "Traffic Detected" : "Normal Traffic"}</p>
          </div>
          <button onClick={onTraffic} className="w-full rounded-xl border border-orange-500/30 bg-orange-500/10 p-3 text-sm font-bold text-orange-400 hover:bg-orange-500/20">
            <AlertTriangle className="mr-2 inline" size={16} /> Simulate Traffic
          </button>
          <button onClick={onOptimize} disabled={optimizing} className="w-full rounded-xl bg-blue-600 p-3 text-sm font-bold hover:bg-blue-500 disabled:opacity-60">
            <Zap className="mr-2 inline" size={16} /> Re-Optimize Route
          </button>
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
            <p className="text-xs text-slate-400">Estimated Fuel Saved</p>
            <p className="mt-2 text-2xl font-extrabold text-emerald-400">{fuelSaved.toFixed(1)} L</p>
            <p className="mt-2 text-xs text-slate-500">Illustrative demo estimate</p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-[#111a2b] p-6">
        <h3 className="text-xl font-bold">Optimization Impact Analysis</h3>
        <p className="mt-1 text-sm text-slate-500">Sample baseline and optimized route comparison</p>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-slate-700 bg-[#0c1423] p-5">
            <p className="text-sm text-slate-400">Baseline Route</p>
            <h4 className="mt-3 text-3xl font-extrabold">22.2 L</h4>
            <div className="mt-4 h-3 rounded-full bg-slate-600" />
            <p className="mt-3 text-xs text-slate-400">Distance: 78 km</p>
          </div>
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-5">
            <p className="text-sm text-emerald-400">Optimized Route</p>
            <h4 className="mt-3 text-3xl font-extrabold">{optimized ? "18.8 L" : "—"}</h4>
            <div className="mt-4 h-3 rounded-full bg-slate-800">
              <div className="h-3 rounded-full bg-emerald-400" style={{ width: optimized ? "84.7%" : "0%" }} />
            </div>
            <p className="mt-3 text-xs text-slate-400">Distance: {optimized ? "69.5 km" : "Run optimization"}</p>
          </div>
        </div>
      </section>
    </div>
  );
}

function RoutePlanningPage({ trafficMode }) {
  const routeData = [
    { id: "VH-01", name: "Vehicle 01", stops: 5, distance: "24.5 km", fuel: "7.2 L", color: "#38bdf8" },
    { id: "VH-02", name: "Vehicle 02", stops: 6, distance: "28.3 km", fuel: "8.1 L", color: "#a78bfa" },
    { id: "VH-03", name: "Vehicle 03", stops: 4, distance: "16.7 km", fuel: "4.9 L", color: "#34d399" },
  ];

  return (
    <div className="space-y-6">
      <SectionHeading eyebrow="ROUTE MANAGEMENT" title="Route Planning" description="Vehicle-wise delivery routes and stop allocation." />

      <div className="grid gap-5 md:grid-cols-3">
        {routeData.map((route) => (
          <div key={route.id} className="rounded-2xl border border-slate-700 bg-[#111a2b] p-6">
            <Truck size={27} style={{ color: route.color }} />
            <h2 className="mt-4 text-xl font-bold">{route.name}</h2>
            <p className="text-xs text-slate-500">{route.id}</p>
            <div className="mt-5 space-y-4 text-sm">
              <div className="flex justify-between"><span className="text-slate-400">Delivery Stops</span><b>{route.stops}</b></div>
              <div className="flex justify-between"><span className="text-slate-400">Distance</span><b>{route.distance}</b></div>
              <div className="flex justify-between"><span className="text-slate-400">Estimated Fuel</span><b>{route.fuel}</b></div>
            </div>
            <div className="mt-5 h-2 rounded-full bg-slate-800">
              <div className="h-2 rounded-full" style={{ width: `${route.stops / 6 * 100}%`, backgroundColor: route.color }} />
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-800 bg-[#111a2b] p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-bold">Delivery Network Map</h2>
          <span className="text-xs text-slate-400">{trafficMode ? "Traffic route preview" : "Standard route preview"}</span>
        </div>
        <RouteMap trafficMode={trafficMode} />
      </div>
    </div>
  );
}

function FuelAnalyticsPage() {
  const fuelData = [
    { name: "Vehicle 01", value: 12.4, color: "#38bdf8" },
    { name: "Vehicle 02", value: 9.8, color: "#a78bfa" },
    { name: "Vehicle 03", value: 4.9, color: "#34d399" },
  ];

  return (
    <div className="space-y-6">
      <SectionHeading eyebrow="FUEL INTELLIGENCE" title="Fuel Analytics" description="Understand fuel usage and compare estimated routing efficiency." />

      <div className="grid gap-5 md:grid-cols-3">
        <StatCard icon={Fuel} label="Baseline Fuel" value="22.2 L" sub="Illustrative sample" color="#fbbf24" />
        <StatCard icon={TrendingDown} label="Optimized Fuel" value="18.8 L" sub="Illustrative sample" color="#34d399" />
        <StatCard icon={BarChart3} label="Estimated Saving" value="15.3%" sub="Demo calculation" color="#38bdf8" />
      </div>

      <div className="rounded-2xl border border-slate-800 bg-[#111a2b] p-6">
        <h2 className="text-lg font-bold">Vehicle-wise Fuel Consumption</h2>
        <p className="mt-1 text-xs text-slate-500">Illustrative fuel values in litres</p>
        <div className="mt-7 space-y-7">
          {fuelData.map((item) => (
            <div key={item.name}>
              <div className="mb-2 flex justify-between text-sm">
                <span>{item.name}</span><b>{item.value} L</b>
              </div>
              <div className="h-4 rounded-full bg-slate-800">
                <div className="h-4 rounded-full" style={{ width: `${item.value / 15 * 100}%`, backgroundColor: item.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-6">
        <h2 className="text-lg font-bold text-emerald-400">Fuel Efficiency Insight</h2>
        <p className="mt-3 text-sm leading-6 text-slate-300">
          The sample optimized scenario estimates 3.4 litres less fuel than the
          baseline scenario. This is a demonstration calculation, not a measured
          real-world saving.
        </p>
      </div>
    </div>
  );
}

function LiveMonitoringPage({ trafficMode }) {
  return (
    <div className="space-y-6">
      <SectionHeading eyebrow="FLEET OPERATIONS" title="Live Monitoring" description="Monitor sample vehicle availability, route status and simulated traffic alerts." />

      <div className="grid gap-5 md:grid-cols-3">
        <StatCard icon={Truck} label="Active Vehicles" value="02" sub="Sample fleet status" color="#34d399" />
        <StatCard icon={Package} label="Delivery Stops" value="15" sub="Planned sample stops" color="#38bdf8" />
        <StatCard icon={Timer} label="Traffic Alerts" value={trafficMode ? "01" : "00"} sub="Simulated alerts" color="#f97316" />
      </div>

      <div className="rounded-2xl border border-slate-800 bg-[#111a2b] p-6">
        <h2 className="mb-5 text-lg font-bold">Vehicle Monitoring</h2>
        <div className="space-y-4">
          {vehicles.map((vehicle) => (
            <div key={vehicle.id} className="flex flex-col justify-between gap-4 rounded-xl bg-[#0c1423] p-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <Truck size={25} style={{ color: vehicle.color }} />
                <div>
                  <p className="font-bold">{vehicle.name}</p>
                  <p className="text-xs text-slate-500">{vehicle.id} · {vehicle.driver}</p>
                </div>
              </div>
              <span className={`w-fit rounded-full px-3 py-1 text-xs ${vehicle.status === "Active" ? "bg-emerald-500/10 text-emerald-400" : "bg-slate-700 text-slate-300"}`}>
                {vehicle.status}
              </span>
              <div className="min-w-32">
                <div className="mb-2 flex justify-between text-xs text-slate-400"><span>Progress</span><span>{vehicle.progress}%</span></div>
                <div className="h-2 rounded-full bg-slate-700">
                  <div className="h-2 rounded-full" style={{ width: `${vehicle.progress}%`, backgroundColor: vehicle.color }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={`rounded-2xl border p-5 ${trafficMode ? "border-orange-500/30 bg-orange-500/10" : "border-emerald-500/20 bg-emerald-500/5"}`}>
        <div className="flex items-center gap-3">
          {trafficMode ? <AlertTriangle className="text-orange-400" /> : <CheckCircle2 className="text-emerald-400" />}
          <div>
            <h3 className="font-bold">{trafficMode ? "Simulated Traffic Alert" : "No Active Traffic Alerts"}</h3>
            <p className="mt-1 text-xs text-slate-400">{trafficMode ? "A sample route disruption is active. Open Dynamic Routing to preview an alternative." : "The demo currently has no simulated traffic disruption."}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function DynamicRoutingPage({ trafficMode, onTraffic, onOptimize, onReset, optimizing, optimized }) {
  return (
    <div className="space-y-6">
      <SectionHeading eyebrow="ADAPTIVE ROUTE ENGINE" title="Dynamic Routing" description="Simulate a disruption and preview an alternative delivery route." />

      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-[#111a2b] p-6">
          <div className="flex items-center gap-3">
            <AlertTriangle className="text-orange-400" size={25} />
            <h2 className="font-bold">Traffic Simulation</h2>
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Trigger a sample traffic disruption to preview a changed route.
            This is a frontend simulation and does not use live traffic data.
          </p>
          <button onClick={onTraffic} className="mt-5 w-full rounded-xl border border-orange-500/30 bg-orange-500/10 p-3 text-sm font-bold text-orange-400 hover:bg-orange-500/20">
            Simulate Traffic Disruption
          </button>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#111a2b] p-6">
          <div className="flex items-center gap-3">
            <Zap className="text-blue-400" size={25} />
            <h2 className="font-bold">Adaptive Re-Optimization</h2>
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Preview a new sample route after the traffic simulation. Actual
            route calculations can be connected to the backend later.
          </p>
          <button onClick={onOptimize} disabled={optimizing} className="mt-5 w-full rounded-xl bg-blue-600 p-3 text-sm font-bold hover:bg-blue-500 disabled:opacity-60">
            {optimizing ? "Re-Optimizing..." : "Re-Optimize Route"}
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-[#111a2b] p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-bold">Adaptive Route Preview</h2>
          <span className={`rounded-full px-3 py-1 text-xs ${trafficMode ? "bg-orange-500/10 text-orange-400" : "bg-emerald-500/10 text-emerald-400"}`}>
            {trafficMode ? "Disruption simulated" : "Normal route"}
          </span>
        </div>
        <RouteMap trafficMode={trafficMode} />
        <div className="mt-4 flex flex-wrap gap-3">
          <button onClick={onReset} className="rounded-xl border border-slate-700 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800">
            <RefreshCw size={15} className="mr-2 inline" /> Reset Scenario
          </button>
          {optimized && <span className="flex items-center text-sm text-emerald-400"><CheckCircle2 size={16} className="mr-2" /> Demo re-optimization complete</span>}
        </div>
      </div>
    </div>
  );
}

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [optimizing, setOptimizing] = useState(false);
  const [trafficMode, setTrafficMode] = useState(false);
  const [optimized, setOptimized] = useState(false);
  const [fuel, setFuel] = useState(22.2);
  const [distance, setDistance] = useState(78);
  const [fuelSaved, setFuelSaved] = useState(0);

  const handleOptimize = () => {
    setOptimizing(true);
    setTimeout(() => {
      setOptimizing(false);
      setTrafficMode(false);
      setOptimized(true);
      setFuel(18.8);
      setDistance(69.5);
      setFuelSaved(3.4);
    }, 1200);
  };

  const handleTraffic = () => {
    setTrafficMode(true);
    setOptimized(false);
    setFuel(25.6);
    setDistance(86.4);
    setFuelSaved(0);
  };

  const handleReset = () => {
    setTrafficMode(false);
    setOptimized(false);
    setFuel(22.2);
    setDistance(78);
    setFuelSaved(0);
  };

  const navItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Route Planning", icon: MapIcon },
    { name: "Fleet Management", icon: Truck },
    { name: "Fuel Analytics", icon: Fuel },
    { name: "Live Monitoring", icon: Activity },
    { name: "Dynamic Routing", icon: RefreshCw },
  ];

  const renderPage = () => {
    const commonProps = {
      trafficMode,
      optimized,
      optimizing,
      onTraffic: handleTraffic,
      onOptimize: handleOptimize,
      onReset: handleReset,
    };

    switch (activePage) {
      case "Route Planning":
        return <RoutePlanningPage trafficMode={trafficMode} />;
      case "Fuel Analytics":
        return <FuelAnalyticsPage />;
      case "Live Monitoring":
        return <LiveMonitoringPage trafficMode={trafficMode} />;
      case "Dynamic Routing":
        return <DynamicRoutingPage {...commonProps} />;
      case "Fleet Management":
        return <LiveMonitoringPage trafficMode={trafficMode} />;
      default:
        return (
          <DashboardPage
            {...commonProps}
            fuel={fuel}
            distance={distance}
            fuelSaved={fuelSaved}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#080d18] text-white">
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-800 bg-[#0d1525] p-6 transition-transform duration-300 lg:translate-x-0 ${mobileMenu ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="mb-10 flex items-center gap-3">
          <div className="rounded-xl bg-blue-500/15 p-3"><Zap size={27} className="text-blue-400" /></div>
          <div>
            <h1 className="text-xl font-extrabold">Quantum<span className="text-blue-400">Route</span></h1>
            <p className="text-xs text-slate-500">Smart Fleet Intelligence</p>
          </div>
        </div>

        <p className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-500">Main Menu</p>
        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.name}
                onClick={() => {
                  setActivePage(item.name);
                  setMobileMenu(false);
                }}
                className={`flex cursor-pointer items-center gap-3 rounded-xl px-4 py-3 transition ${
                  activePage === item.name
                    ? "border border-blue-500/20 bg-blue-500/10 text-blue-400"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <Icon size={19} />
                <span className="text-sm font-medium">{item.name}</span>
              </div>
            );
          })}
        </nav>

        <div className="mt-auto rounded-2xl border border-blue-500/20 bg-blue-500/10 p-4">
          <div className="mb-2 flex items-center gap-2 text-blue-400">
            <Zap size={17} /><span className="text-sm font-bold">Smart Optimization</span>
          </div>
          <p className="text-xs leading-5 text-slate-400">
            Adaptive routing designed to reduce fuel consumption and delivery costs.
          </p>
        </div>

        <div className="mt-5 flex items-center gap-3 text-slate-400">
          <Settings size={18} /><span className="text-sm">Settings</span>
        </div>
      </aside>

      <main className="min-h-screen lg:ml-64">
        <header className="sticky top-0 z-40 flex items-center justify-between border-b border-slate-800 bg-[#080d18]/95 px-5 py-5 backdrop-blur-xl md:px-8">
          <div className="flex items-center gap-4">
            <button onClick={() => setMobileMenu(!mobileMenu)} className="rounded-lg p-2 text-slate-300 hover:bg-slate-800 lg:hidden">
              <Menu size={22} />
            </button>
            <div>
              <h2 className="text-xl font-bold md:text-2xl">{activePage === "Dashboard" ? "Fleet Dashboard" : activePage}</h2>
              <p className="mt-1 text-xs text-slate-500">Intelligent Last-Mile Delivery Optimization</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-xl border border-slate-700 bg-[#111a2b] px-4 py-2 md:flex">
              <Search size={17} className="text-slate-500" /><span className="text-sm text-slate-500">Search...</span>
            </div>
            <button className="relative rounded-xl border border-slate-700 bg-[#111a2b] p-3 text-slate-400">
              <Bell size={19} /><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-blue-400" />
            </button>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 font-bold">QR</div>
          </div>
        </header>

        <div className="space-y-8 p-5 md:p-8">
          {renderPage()}
          <footer className="flex flex-col justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 md:flex-row">
            <p>© 2026 QuantumRoute · Fuel-Aware Adaptive Routing</p>
            <p>Frontend prototype · Illustrative simulation data</p>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;
