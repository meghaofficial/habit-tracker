import React, { useMemo, useState } from "react";

interface Target {
  id: string;
  name: string;
  color: string;
}

interface Activity {
  title: string;
  description: string;
}

interface Period {
  key: string;
  label: string;
  subLabel: string;
  fullLabel: string;
}

interface Draft {
  title: string;
  description: string;
}

type TimelineMode = "month" | "week";

const COLORS = [
  { name: "Blue", value: "#3B82F6" },
  { name: "Purple", value: "#A855F7" },
  { name: "Green", value: "#10B981" },
  { name: "Orange", value: "#F59E0B" },
  { name: "Pink", value: "#EC4899" },
  { name: "Cyan", value: "#06B6D4" },
  { name: "Red", value: "#EF4444" },
];

const uid = (): string => Math.random().toString(36).slice(2, 10);

const pad = (n: number): string => String(n).padStart(2, "0");

const toMonthValue = (date: Date): string =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}`;

const getMonthDate = (value: string): Date => {
  const [year, month] = value.split("-").map(Number);
  return new Date(year, month - 1, 1);
};

const addMonths = (date: Date, amount: number): Date =>
  new Date(date.getFullYear(), date.getMonth() + amount, 1);

const getISOWeek = (date: Date): number => {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());

  d.setDate(d.getDate() + 4 - (d.getDay() || 7));

  const yearStart = new Date(d.getFullYear(), 0, 1);

  return Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
};

const getWeekValue = (date: Date): string =>
  `${date.getFullYear()}-W${pad(getISOWeek(date))}`;

const parseWeekValue = (value: string): Date => {
  const [year, week] = value.split("-W").map(Number);

  const monday = new Date(year, 0, 4);

  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));

  monday.setDate(monday.getDate() + (week - 1) * 7);

  return monday;
};

const getPeriods = (
  mode: TimelineMode,
  start: string,
  end: string,
): Period[] => {
  if (!start || !end) return [];

  if (mode === "month") {
    const from = getMonthDate(start);
    const to = getMonthDate(end);

    if (from > to) return [];

    const periods: Period[] = [];
    let current = from;

    while (current <= to && periods.length < 120) {
      periods.push({
        key: toMonthValue(current),
        label: current.toLocaleDateString("en-US", {
          month: "short",
        }),
        subLabel: String(current.getFullYear()),
        fullLabel: current.toLocaleDateString("en-US", {
          month: "long",
          year: "numeric",
        }),
      });

      current = addMonths(current, 1);
    }

    return periods;
  }

  const from = parseWeekValue(start);
  const to = parseWeekValue(end);

  if (from > to) return [];

  const periods: Period[] = [];
  let current = new Date(from);

  while (current <= to && periods.length < 260) {
    const weekEnd = new Date(current);
    weekEnd.setDate(weekEnd.getDate() + 6);

    const weekNumber = getISOWeek(current);

    periods.push({
      key: getWeekValue(current),
      label: `Week ${weekNumber}`,
      subLabel: current.toLocaleDateString("en-US", {
        month: "short",
      }),
      fullLabel: `${current.toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
      })} – ${weekEnd.toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })}`,
    });

    current.setDate(current.getDate() + 7);
  }

  return periods;
};

const INITIAL_TARGETS: Target[] = [
  { id: "dsa", name: "DSA", color: "#3B82F6" },
  { id: "system", name: "System Design", color: "#A855F7" },
  { id: "skills", name: "Skills", color: "#10B981" },
  { id: "projects", name: "Projects", color: "#F59E0B" },
];

const PlanMainComponent: React.FC = () => {
  const today = new Date();

  const currentMonth = toMonthValue(today);
  const currentWeek = getWeekValue(today);

  // Timeline configuration
  const [mode, setMode] = useState<TimelineMode>("month");

  const [startMonth, setStartMonth] = useState<string>(currentMonth);
  const [endMonth, setEndMonth] = useState<string>(
    toMonthValue(addMonths(today, 5)),
  );

  const [startWeek, setStartWeek] = useState<string>(currentWeek);
  const [endWeek, setEndWeek] = useState<string>(
    getWeekValue(
      new Date(today.getFullYear(), today.getMonth(), today.getDate() + 49),
    ),
  );

  // Targets
  const [targets, setTargets] = useState<Target[]>(INITIAL_TARGETS);

  // Activities indexed by target and period
  const [activities, setActivities] = useState<Record<string, Activity>>({});

  // Expanded and editing cells
  const [expandedCell, setExpandedCell] = useState<string | null>(null);
  const [editingCell, setEditingCell] = useState<string | null>(null);

  const [draft, setDraft] = useState<Draft>({
    title: "",
    description: "",
  });

  // Target creation
  const [newTarget, setNewTarget] = useState<string>("");
  const [showTargetForm, setShowTargetForm] = useState<boolean>(false);
  const [selectedColor, setSelectedColor] = useState<string>(COLORS[0].value);

  // Generate timeline periods
  const periods = useMemo(
    () =>
      getPeriods(
        mode,
        mode === "month" ? startMonth : startWeek,
        mode === "month" ? endMonth : endWeek,
      ),
    [mode, startMonth, endMonth, startWeek, endWeek],
  );

  const cellKey = (targetId: string, periodKey: string): string =>
    `${targetId}_${periodKey}`;

  // Change timeline mode
  const handleModeChange = (value: TimelineMode): void => {
    setMode(value);
    setExpandedCell(null);
    setEditingCell(null);
  };

  // Add target
  const handleAddTarget = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    const name = newTarget.trim();

    if (!name) return;

    setTargets((prev) => [
      ...prev,
      {
        id: uid(),
        name,
        color: selectedColor,
      },
    ]);

    setNewTarget("");
    setShowTargetForm(false);
  };

  // Remove target and its activities
  const handleRemoveTarget = (targetId: string): void => {
    setTargets((prev) => prev.filter((target) => target.id !== targetId));

    setActivities((prev) => {
      const next = { ...prev };

      Object.keys(next).forEach((key) => {
        if (key.startsWith(`${targetId}_`)) {
          delete next[key];
        }
      });

      return next;
    });
  };

  // Open activity or create new one
  const handleOpenCell = (targetId: string, periodKey: string): void => {
    const key = cellKey(targetId, periodKey);

    if (activities[key]) {
      setEditingCell(null);
      setExpandedCell((prev) => (prev === key ? null : key));
      return;
    }

    setExpandedCell(null);
    setEditingCell(key);

    setDraft({
      title: "",
      description: "",
    });
  };

  // Edit existing activity
  const handleEditActivity = (key: string): void => {
    const activity = activities[key];

    if (!activity) return;

    setExpandedCell(null);
    setEditingCell(key);

    setDraft({
      title: activity.title,
      description: activity.description || "",
    });
  };

  // Save activity
  const handleSaveActivity = (
    e: React.FormEvent<HTMLFormElement>,
    key: string,
  ): void => {
    e.preventDefault();

    if (!draft.title.trim()) return;

    setActivities((prev) => ({
      ...prev,
      [key]: {
        title: draft.title.trim(),
        description: draft.description.trim(),
      },
    }));

    setEditingCell(null);
    setExpandedCell(key);

    setDraft({
      title: "",
      description: "",
    });
  };

  // Delete activity
  const handleDeleteActivity = (key: string): void => {
    setActivities((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });

    setExpandedCell(null);
    setEditingCell(null);
  };

  // Cancel activity editing
  const handleCancel = (): void => {
    setEditingCell(null);

    setDraft({
      title: "",
      description: "",
    });
  };

  const gridColumns = `170px repeat(${targets.length}, minmax(230px, 1fr))`;

  type EditingField = "title" | "description" | null;

  const [editingField, setEditingField] = useState<EditingField>(null);
  const [editValue, setEditValue] = useState("");
  const [deleteConfirmCell, setDeleteConfirmCell] = useState<string | null>(
    null,
  );

  const handleInlineEdit = (
    field: Exclude<EditingField, null>,
    value: string,
  ) => {
    setEditingField(field);
    setEditValue(value);
  };

  const handleInlineSave = (key: string) => {
    if (!editingField) return;

    setActivities((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        [editingField]:
          editingField === "title"
            ? editValue.trim() || prev[key].title
            : editValue.trim(),
      },
    }));

    setEditingField(null);
    setEditValue("");
  };

  const handleDeleteRequest = (
    e: React.MouseEvent<HTMLDivElement>,
    key: string,
  ) => {
    e.preventDefault();
    e.stopPropagation();

    setExpandedCell(key);
    setEditingField(null);
    setDeleteConfirmCell(key);
  };

  const handleDeleteConfirm = (key: string) => {
    handleDeleteActivity(key);
    setDeleteConfirmCell(null);
  };

  return (
    <div className="min-h-screen bg-[#090A0D] p-4 text-white md:p-6">
      <div className="mx-auto max-w-[1800px] space-y-5">
        {/* Heading */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>Workspace</span>
              <span>/</span>
              <span className="text-gray-300">Planning Roadmap</span>
            </div>

            <h1 className="mt-2 text-2xl font-bold tracking-tight">
              My Planning Timeline
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Organize your goals and distribute your efforts over time.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-xl border border-white/10 bg-[#121419] px-4 py-2.5">
              <p className="text-xs text-gray-500">Active targets</p>
              <p className="mt-0.5 text-lg font-semibold">{targets.length}</p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#121419] px-4 py-2.5">
              <p className="text-xs text-gray-500">Scheduled activities</p>
              <p className="mt-0.5 text-lg font-semibold">
                {Object.keys(activities).length}
              </p>
            </div>
          </div>
        </div>

        {/* Timeline controls */}
        <div className="flex flex-wrap items-end justify-between gap-5 rounded-xl border border-white/10 bg-[#111318] p-4">
          <div className="flex flex-wrap items-end gap-4">
            {/* View mode */}
            <div>
              <label className="mb-2 block text-xs font-medium text-gray-400">
                Timeline view
              </label>

              <div className="flex rounded-lg border border-white/10 bg-[#090A0D] p-1">
                {(["month", "week"] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => handleModeChange(item)}
                    className={`rounded-md px-4 py-2 text-sm capitalize transition ${
                      mode === item
                        ? "bg-[#F97316] font-semibold text-black"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    {item} wise
                  </button>
                ))}
              </div>
            </div>

            {/* Month range */}
            {mode === "month" ? (
              <>
                <div>
                  <label className="mb-2 block text-xs text-gray-400">
                    From month
                  </label>

                  <input
                    type="month"
                    value={startMonth}
                    onChange={(e) => setStartMonth(e.target.value)}
                    className="rounded-lg border border-white/10 bg-[#090A0D] px-3 py-2.5 text-sm text-white outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs text-gray-400">
                    Until month
                  </label>

                  <input
                    type="month"
                    value={endMonth}
                    min={startMonth}
                    onChange={(e) => setEndMonth(e.target.value)}
                    className="rounded-lg border border-white/10 bg-[#090A0D] px-3 py-2.5 text-sm text-white outline-none focus:border-orange-500"
                  />
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="mb-2 block text-xs text-gray-400">
                    Starting week
                  </label>

                  <input
                    type="week"
                    value={startWeek}
                    onChange={(e) => setStartWeek(e.target.value)}
                    className="rounded-lg border border-white/10 bg-[#090A0D] px-3 py-2.5 text-sm text-white outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs text-gray-400">
                    Until week
                  </label>

                  <input
                    type="week"
                    value={endWeek}
                    min={startWeek}
                    onChange={(e) => setEndWeek(e.target.value)}
                    className="rounded-lg border border-white/10 bg-[#090A0D] px-3 py-2.5 text-sm text-white outline-none focus:border-orange-500"
                  />
                </div>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowTargetForm((prev) => !prev)}
            className="rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-orange-400"
          >
            + Add Target
          </button>
        </div>

        {/* Add target form */}
        {showTargetForm && (
          <form
            onSubmit={handleAddTarget}
            className="flex flex-wrap items-end gap-4 rounded-xl border border-white/10 bg-[#111318] p-4"
          >
            <div className="min-w-[200px] flex-1">
              <label className="mb-2 block text-xs text-gray-400">
                Target name
              </label>

              <input
                autoFocus
                value={newTarget}
                onChange={(e) => setNewTarget(e.target.value)}
                placeholder="e.g. DSA, System Design, Projects..."
                className="w-full rounded-lg border border-white/10 bg-[#090A0D] px-3 py-2.5 text-sm outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs text-gray-400">
                Target color
              </label>

              <div className="flex gap-2">
                {COLORS.map((color) => (
                  <button
                    key={color.value}
                    type="button"
                    title={color.name}
                    onClick={() => setSelectedColor(color.value)}
                    className={`h-8 w-8 rounded-full transition ${
                      selectedColor === color.value
                        ? "ring-2 ring-white ring-offset-2 ring-offset-[#111318]"
                        : ""
                    }`}
                    style={{ backgroundColor: color.value }}
                  />
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-black hover:bg-orange-400"
            >
              Create target
            </button>

            <button
              type="button"
              onClick={() => setShowTargetForm(false)}
              className="rounded-lg border border-white/10 px-4 py-2.5 text-sm text-gray-400 hover:text-white"
            >
              Cancel
            </button>
          </form>
        )}

        {/* Timeline */}
        <div className="overflow-hidden rounded-xl border border-white/10 bg-[#101216]">
          {/* Timeline header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
            <div>
              <h2 className="text-sm font-semibold">Timeline overview</h2>

              <p className="mt-1 text-xs text-gray-500">
                Select an empty cell to schedule an activity.
              </p>
            </div>

            <div className="flex items-center gap-4 text-xs text-gray-400">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-orange-500" />
                Scheduled
              </span>

              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-gray-600" />
                Empty
              </span>
            </div>
          </div>

          {/* Scrollable grid */}
          <div className="custom-timeline-scroll max-h-[650px] overflow-auto">
            {periods.length > 0 ? (
              <div
                className="grid min-w-max"
                style={{
                  gridTemplateColumns: gridColumns,
                }}
              >
                {/* Top-left sticky cell */}
                <div className="sticky left-0 top-0 z-40 flex min-h-[86px] flex-col justify-center border-b border-r border-white/10 bg-[#17191F] px-4">
                  <span className="text-xs font-semibold text-gray-300">
                    TIME PERIOD
                  </span>

                  <span className="mt-1 text-[10px] text-gray-500">
                    {mode === "month" ? "Month / Year" : "Week / Month"}
                  </span>
                </div>

                {/* Target headers */}
                {targets.map((target) => (
                  <div
                    key={target.id}
                    className="sticky top-0 z-30 flex min-h-[86px] items-center justify-between border-b border-r border-white/10 bg-[#17191F] px-4"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: target.color }}
                        />

                        <span className="truncate text-sm font-semibold">
                          {target.name}
                        </span>
                      </div>

                      <p className="mt-1 pl-[18px] text-[10px] text-gray-500">
                        Overall target
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRemoveTarget(target.id)}
                      title="Remove target"
                      className="ml-2 rounded-md p-1 text-gray-600 transition hover:bg-white/10 hover:text-red-400"
                    >
                      ×
                    </button>
                  </div>
                ))}

                {/* Period rows */}
                {periods.map((period) => (
                  <React.Fragment key={period.key}>
                    {/* Left period label */}
                    <div className="sticky left-0 z-20 flex min-h-[135px] flex-col justify-center border-b border-r border-white/10 bg-[#14171C] px-4">
                      <span className="text-sm font-semibold text-gray-200">
                        {period.label}
                      </span>

                      <span className="mt-1 text-xs text-gray-500">
                        {period.subLabel}
                      </span>

                      <span className="mt-2 text-[10px] text-gray-600">
                        {period.fullLabel}
                      </span>
                    </div>

                    {/* Target cells */}
                    {targets.map((target) => {
                      const key = cellKey(target.id, period.key);

                      const activity = activities[key];

                      const isExpanded = expandedCell === key;
                      const isEditing = editingCell === key;

                      return (
                        <div
                          key={key}
                          className="group relative min-h-[135px] border-b border-r border-white/[0.07] p-3 transition-colors hover:bg-white/[0.015]"
                        >
                          {/* Existing activity */}

                          {activity && !isEditing && (
                            <div
                              onContextMenu={(e) => handleDeleteRequest(e, key)}
                              onDoubleClick={(e) => handleDeleteRequest(e, key)}
                              className="w-full overflow-hidden rounded-xl border transition-all duration-300"
                              style={{
                                backgroundColor: target.color,
                                borderColor: `${target.color}CC`,
                                boxShadow: `0 0 8px ${target.color}20`,
                              }}
                            >
                              {/* Activity title */}
                              <div
                                className="min-h-[68px] px-4 py-3 flex items-center"
                                onClick={() => {
                                  if (editingField) return;
                                  setExpandedCell((prev) =>
                                    prev === key ? null : key,
                                  );
                                }}
                              >
                                {editingField === "title" ? (
                                  <input
                                    autoFocus
                                    value={editValue}
                                    onChange={(e) =>
                                      setEditValue(e.target.value)
                                    }
                                    onBlur={() => handleInlineSave(key)}
                                    onClick={(e) => e.stopPropagation()}
                                    onKeyDown={(e) => {
                                      if (e.key === "Enter") {
                                        e.preventDefault();
                                        handleInlineSave(key);
                                      }
                                      if (e.key === "Escape") {
                                        setEditingField(null);
                                        setEditValue("");
                                      }
                                    }}
                                    className="w-full bg-transparent text-sm font-semibold text-white outline-none"
                                  />
                                ) : (
                                  <span
                                    onClick={(e) => {
                                      if (!isExpanded) return;
                                      e.stopPropagation();
                                      handleInlineEdit("title", activity.title);
                                    }}
                                    className={`w-full text-sm font-semibold text-white ${
                                      isExpanded
                                        ? "cursor-text"
                                        : "cursor-pointer"
                                    }`}
                                    title={
                                      isExpanded
                                        ? "Click to edit title"
                                        : undefined
                                    }
                                  >
                                    {activity.title}
                                  </span>
                                )}
                              </div>

                              {/* Expanded content */}
                              <div
                                className="grid transition-all duration-300 ease-in-out"
                                style={{
                                  gridTemplateRows: isExpanded ? "1fr" : "0fr",
                                  opacity: isExpanded ? 1 : 0,
                                }}
                              >
                                <div className="overflow-hidden">
                                  <div className="px-4 pb-4">
                                    {/* Inline description editing */}
                                    {editingField === "description" ? (
                                      <textarea
                                        autoFocus
                                        value={editValue}
                                        onChange={(e) =>
                                          setEditValue(e.target.value)
                                        }
                                        onBlur={() => handleInlineSave(key)}
                                        onClick={(e) => e.stopPropagation()}
                                        onKeyDown={(e) => {
                                          if (e.key === "Escape") {
                                            setEditingField(null);
                                            setEditValue("");
                                          }
                                        }}
                                        rows={3}
                                        className="w-full resize-none bg-transparent text-sm leading-relaxed text-white/90 outline-none"
                                      />
                                    ) : (
                                      <p
                                        onClick={() =>
                                          handleInlineEdit(
                                            "description",
                                            activity.description || "",
                                          )
                                        }
                                        className="min-h-[24px] whitespace-pre-wrap break-words text-sm leading-relaxed text-white/90 cursor-text"
                                        title="Click to edit description"
                                      >
                                        {activity.description ||
                                          "Add a description..."}
                                      </p>
                                    )}

                                    {/* Delete confirmation */}
                                    {deleteConfirmCell === key && (
                                      <div
                                        className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/20 pt-3"
                                        onClick={(e) => e.stopPropagation()}
                                      >
                                        <span className="text-sm font-medium text-white">
                                          Delete this activity?
                                        </span>

                                        <div className="flex gap-2">
                                          <button
                                            type="button"
                                            onClick={() =>
                                              setDeleteConfirmCell(null)
                                            }
                                            className="rounded-lg border border-white/30 px-3 py-1.5 text-xs text-white hover:bg-white/10"
                                          >
                                            Cancel
                                          </button>

                                          <button
                                            type="button"
                                            onClick={() =>
                                              handleDeleteConfirm(key)
                                            }
                                            className="rounded-lg bg-red-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-600"
                                          >
                                            Confirm delete
                                          </button>
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}

                          {/* Create / Edit form */}
                          {isEditing && (
                            <form
                              onSubmit={(e) => handleSaveActivity(e, key)}
                              className="relative z-10 rounded-xl border p-3 shadow-xl"
                              style={{
                                borderColor: target.color,
                                backgroundColor: "#171A21",
                                boxShadow: `0 0 18px ${target.color}20`,
                              }}
                            >
                              <div className="mb-3 flex items-center justify-between">
                                <span
                                  className="text-[10px] font-bold uppercase tracking-wider"
                                  style={{ color: target.color }}
                                >
                                  {activity ? "Edit activity" : "New activity"}
                                </span>

                                <button
                                  type="button"
                                  onClick={handleCancel}
                                  className="text-gray-500 hover:text-white"
                                >
                                  ×
                                </button>
                              </div>

                              <input
                                autoFocus
                                value={draft.title}
                                onChange={(e) =>
                                  setDraft((prev) => ({
                                    ...prev,
                                    title: e.target.value,
                                  }))
                                }
                                placeholder="Activity title..."
                                className="w-full rounded-md border border-white/10 bg-[#0C0E12] px-2.5 py-2 text-xs font-semibold outline-none focus:border-white/30"
                              />

                              <textarea
                                value={draft.description}
                                onChange={(e) =>
                                  setDraft((prev) => ({
                                    ...prev,
                                    description: e.target.value,
                                  }))
                                }
                                placeholder="Add description..."
                                rows={3}
                                className="mt-2 w-full resize-none rounded-md border border-white/10 bg-[#0C0E12] px-2.5 py-2 text-xs outline-none focus:border-white/30"
                              />

                              <div className="mt-2 flex justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={handleCancel}
                                  className="rounded-md px-3 py-1.5 text-[11px] text-gray-400 hover:text-white"
                                >
                                  Cancel
                                </button>

                                <button
                                  type="submit"
                                  disabled={!draft.title.trim()}
                                  className="rounded-md px-3 py-1.5 text-[11px] font-semibold text-black disabled:cursor-not-allowed disabled:opacity-40"
                                  style={{
                                    backgroundColor: target.color,
                                  }}
                                >
                                  Save activity
                                </button>
                              </div>
                            </form>
                          )}

                          {/* Empty cell */}
                          {!activity && !isEditing && (
                            <button
                              type="button"
                              onClick={() =>
                                handleOpenCell(target.id, period.key)
                              }
                              className="flex min-h-[105px] w-full items-center justify-center rounded-xl border border-dashed border-white/[0.07] text-gray-700 opacity-0 transition-all duration-200 hover:border-white/20 hover:bg-white/[0.025] hover:text-gray-400 group-hover:opacity-100"
                              title={`Add activity to ${target.name} - ${period.fullLabel}`}
                            >
                              <span className="text-xl">+</span>
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </React.Fragment>
                ))}
              </div>
            ) : (
              <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
                <span className="text-3xl text-gray-600">◷</span>

                <p className="mt-3 text-sm font-semibold text-gray-300">
                  Invalid timeline range
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Select an end period that comes after your start period.
                </p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#14171C] px-5 py-3">
            <p className="text-xs text-gray-500">
              {periods.length} {mode === "month" ? "months" : "weeks"} ·{" "}
              {targets.length} targets
            </p>

            <p className="text-xs text-gray-500">
              Click any empty cell to schedule an activity.
            </p>
          </div>
        </div>
      </div>

      {/* Scrollbar styling */}
      <style>{`
        .custom-timeline-scroll {
          scrollbar-width: thin;
          scrollbar-color: #41444d #111318;
        }

        .custom-timeline-scroll::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }

        .custom-timeline-scroll::-webkit-scrollbar-track {
          background: #111318;
        }

        .custom-timeline-scroll::-webkit-scrollbar-thumb {
          background: #41444d;
          border-radius: 10px;
        }

        .custom-timeline-scroll::-webkit-scrollbar-thumb:hover {
          background: #666b78;
        }

        input[type="month"],
        input[type="week"] {
          color-scheme: dark;
        }
      `}</style>
    </div>
  );
};

export default PlanMainComponent;
