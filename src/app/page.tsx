"use client";

import { useState } from "react";
import {
  schedule,
  getTypeColor,
  getServiceColor,
  getTypeCategory,
  type ScheduledItem,
} from "@/schedule";

function ContentCard({
  item,
  index,
  isExpanded,
  onToggle,
}: {
  item: ScheduledItem;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const dateObj = new Date(item.date + "T12:00:00");
  const monthDay = dateObj.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
  const typeCat = getTypeCategory(item.type);
  const hashtags = item.caption.match(/#\w+/g) || [];
  const captionBody = item.caption
    .replace(/#\w+/g, "")
    .trim()
    .split("\n")
    .filter((l) => l.trim());

  return (
    <div
      className={`group relative border border-zinc-800 rounded-xl overflow-hidden transition-all duration-300 ${
        isExpanded ? "bg-zinc-900/80" : "bg-zinc-900/40 hover:bg-zinc-900/60"
      }`}
    >
      {/* Day label banner */}
      {item.dayLabel && (
        <div
          className={`px-4 py-1.5 text-xs font-bold tracking-widest uppercase ${
            item.dayLabel.includes("Supplement")
              ? "bg-green-500/20 text-green-400"
              : "bg-pink-500/20 text-pink-400"
          }`}
        >
          {item.dayLabel}
        </div>
      )}

      <button
        onClick={onToggle}
        className="w-full text-left px-5 py-4 cursor-pointer"
      >
        <div className="flex items-start gap-4">
          {/* Date block */}
          <div className="flex-shrink-0 text-center w-14">
            <div className="text-2xl font-bold text-white leading-none">
              {dateObj.getDate()}
            </div>
            <div className="text-[11px] uppercase tracking-wider text-zinc-500 mt-0.5">
              {item.dayOfWeek.slice(0, 3)}
            </div>
          </div>

          {/* Content info */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${getTypeColor(
                  item.type
                )}`}
              >
                {typeCat}
              </span>
              <span
                className={`text-xs font-medium ${getServiceColor(
                  item.service
                )}`}
              >
                {item.service}
              </span>
            </div>
            <p className="text-sm text-zinc-300 line-clamp-1">
              {captionBody[0]}
            </p>
          </div>

          {/* Content # and expand */}
          <div className="flex-shrink-0 flex items-center gap-3">
            <span className="text-xs text-zinc-600 font-mono">#{item.id}</span>
            <svg
              className={`w-4 h-4 text-zinc-500 transition-transform ${
                isExpanded ? "rotate-180" : ""
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>
      </button>

      {/* Expanded content */}
      {isExpanded && (
        <div className="px-5 pb-5 border-t border-zinc-800">
          <div className="pt-4 space-y-4">
            {/* Full type label */}
            <div className="text-xs text-zinc-500">
              <span className="font-semibold text-zinc-400">Format:</span>{" "}
              {item.type}
            </div>

            {/* Caption */}
            <div className="space-y-2">
              {captionBody.map((line, i) => (
                <p key={i} className="text-sm text-zinc-300 leading-relaxed">
                  {line}
                </p>
              ))}
            </div>

            {/* Hashtags */}
            {hashtags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {hashtags.map((tag, i) => (
                  <span
                    key={i}
                    className="text-[11px] text-blue-400/70 bg-blue-500/10 px-2 py-0.5 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Link */}
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
              View Content
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

function CalendarView() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  // Build calendar grid - June/July 2026
  const startDate = new Date(2026, 5, 8); // June 8
  const endDate = new Date(2026, 6, 7); // July 7

  // Find the Sunday before or on the start date for calendar alignment
  const calStart = new Date(2026, 5, 7); // June 7 is Sunday
  const calEnd = new Date(2026, 6, 11); // Saturday after July 7

  const weeks: (ScheduledItem | null)[][] = [];
  let current = new Date(calStart);
  let week: (ScheduledItem | null)[] = [];

  while (current <= calEnd) {
    const dateStr = `${current.getFullYear()}-${String(
      current.getMonth() + 1
    ).padStart(2, "0")}-${String(current.getDate()).padStart(2, "0")}`;
    const item = schedule.find((s) => s.date === dateStr) || null;
    week.push(item);

    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
    current.setDate(current.getDate() + 1);
  }
  if (week.length > 0) {
    while (week.length < 7) week.push(null);
    weeks.push(week);
  }

  const dayHeaders = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const selected = expandedId !== null ? schedule.find((s) => s.id === expandedId) : null;

  return (
    <div>
      <div className="grid grid-cols-7 gap-1 mb-1">
        {dayHeaders.map((d) => (
          <div
            key={d}
            className="text-center text-[11px] uppercase tracking-wider text-zinc-500 py-2 font-medium"
          >
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {weeks.flat().map((item, i) => {
          if (!item) {
            return (
              <div
                key={i}
                className="aspect-square rounded-lg bg-zinc-900/20 border border-zinc-800/30"
              />
            );
          }
          const dateObj = new Date(item.date + "T12:00:00");
          const isSelected = expandedId === item.id;
          const typeCat = getTypeCategory(item.type);

          return (
            <button
              key={i}
              onClick={() =>
                setExpandedId(isSelected ? null : item.id)
              }
              className={`aspect-square rounded-lg border p-1.5 flex flex-col items-start justify-between transition-all cursor-pointer ${
                isSelected
                  ? "border-white/30 bg-zinc-800 ring-1 ring-white/10"
                  : "border-zinc-800 bg-zinc-900/40 hover:bg-zinc-900/70 hover:border-zinc-700"
              }`}
            >
              <span className="text-xs font-bold text-white">
                {dateObj.getDate()}
              </span>
              <div className="w-full">
                {item.dayLabel && (
                  <div
                    className={`text-[8px] font-bold leading-tight mb-0.5 ${
                      item.dayLabel.includes("Supplement")
                        ? "text-green-400"
                        : "text-pink-400"
                    }`}
                  >
                    {item.dayLabel.includes("Supplement") ? "SUPP" : "TEST"}
                  </div>
                )}
                <div
                  className={`text-[9px] leading-tight font-medium truncate ${
                    getServiceColor(item.service)
                  }`}
                >
                  {typeCat}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected item detail */}
      {selected && (
        <div className="mt-4 p-4 bg-zinc-900/60 border border-zinc-800 rounded-xl">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-white">
                {new Date(selected.date + "T12:00:00").toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "short",
                  day: "numeric",
                })}
              </span>
              {selected.dayLabel && (
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                    selected.dayLabel.includes("Supplement")
                      ? "bg-green-500/20 text-green-400"
                      : "bg-pink-500/20 text-pink-400"
                  }`}
                >
                  {selected.dayLabel}
                </span>
              )}
            </div>
            <span className="text-xs text-zinc-600 font-mono">
              #{selected.id}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${getTypeColor(
                selected.type
              )}`}
            >
              {selected.type}
            </span>
            <span
              className={`text-xs font-medium ${getServiceColor(
                selected.service
              )}`}
            >
              {selected.service}
            </span>
          </div>
          <div className="space-y-2 mb-3">
            {selected.caption
              .replace(/#\w+/g, "")
              .trim()
              .split("\n")
              .filter((l) => l.trim())
              .map((line, i) => (
                <p key={i} className="text-sm text-zinc-300 leading-relaxed">
                  {line}
                </p>
              ))}
          </div>
          <div className="flex flex-wrap gap-1.5 mb-3">
            {(selected.caption.match(/#\w+/g) || []).map((tag, i) => (
              <span
                key={i}
                className="text-[11px] text-blue-400/70 bg-blue-500/10 px-2 py-0.5 rounded"
              >
                {tag}
              </span>
            ))}
          </div>
          <a
            href={selected.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
            View Content
          </a>
        </div>
      )}
    </div>
  );
}

function Stats() {
  const typeBreakdown: Record<string, number> = {};
  const serviceBreakdown: Record<string, number> = {};
  for (const item of schedule) {
    const cat = getTypeCategory(item.type);
    typeBreakdown[cat] = (typeBreakdown[cat] || 0) + 1;
    serviceBreakdown[item.service] = (serviceBreakdown[item.service] || 0) + 1;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-4">
        <h3 className="text-xs uppercase tracking-wider text-zinc-500 font-semibold mb-3">
          Content Format Mix
        </h3>
        <div className="space-y-2">
          {Object.entries(typeBreakdown)
            .sort((a, b) => b[1] - a[1])
            .map(([type, count]) => (
              <div key={type} className="flex items-center gap-3">
                <div className="flex-1">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-zinc-300">{type}</span>
                    <span className="text-zinc-500">{count}</span>
                  </div>
                  <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                      style={{ width: `${(count / 30) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
      <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-4">
        <h3 className="text-xs uppercase tracking-wider text-zinc-500 font-semibold mb-3">
          Service Coverage
        </h3>
        <div className="space-y-2">
          {Object.entries(serviceBreakdown)
            .sort((a, b) => b[1] - a[1])
            .map(([service, count]) => (
              <div key={service} className="flex items-center gap-3">
                <div className="flex-1">
                  <div className="flex justify-between text-xs mb-1">
                    <span className={`${getServiceColor(service)}`}>
                      {service}
                    </span>
                    <span className="text-zinc-500">{count}</span>
                  </div>
                  <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
                      style={{ width: `${(count / 30) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [view, setView] = useState<"list" | "calendar">("list");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#0f0f0f]">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-[#0f0f0f]/90 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">
                Serotonin Centers
              </h1>
              <p className="text-xs text-zinc-500 mt-0.5">
                30-Day Content Deployment &middot; June 8 - July 7, 2026
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setView("list")}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  view === "list"
                    ? "bg-white text-black"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                List
              </button>
              <button
                onClick={() => setView("calendar")}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  view === "calendar"
                    ? "bg-white text-black"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Calendar
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Stats */}
        <Stats />

        {/* Legend */}
        <div className="flex flex-wrap gap-3 text-[11px]">
          <span className="text-zinc-500 font-semibold uppercase tracking-wider self-center">
            Themes:
          </span>
          <span className="bg-green-500/15 text-green-400 px-2.5 py-1 rounded-full font-medium">
            Supplement Saturday
          </span>
          <span className="bg-pink-500/15 text-pink-400 px-2.5 py-1 rounded-full font-medium">
            Testimonial Tuesday
          </span>
        </div>

        {/* Content */}
        {view === "list" ? (
          <div className="space-y-2">
            {schedule.map((item, i) => (
              <ContentCard
                key={item.id}
                item={item}
                index={i}
                isExpanded={expandedId === item.id}
                onToggle={() =>
                  setExpandedId(expandedId === item.id ? null : item.id)
                }
              />
            ))}
          </div>
        ) : (
          <CalendarView />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 mt-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 text-center">
          <p className="text-xs text-zinc-600">
            Content Calendar by The Creative Cave &middot; Serotonin Centers 2026
          </p>
        </div>
      </footer>
    </div>
  );
}
