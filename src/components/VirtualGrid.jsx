import { useRef, useState, useEffect } from "react";

const ROW_HEIGHT = 40;
const VIEWPORT_HEIGHT = 600;
const BUFFER = 10;

export default function VirtualGrid({ data }) {

const containerRef = useRef(null);

const [scrollTop, setScrollTop] = useState(0);
const [search, setSearch] = useState("");
const [fps, setFps] = useState(0);
const [sortOrder, setSortOrder] = useState("asc");
const [statusFilter, setStatusFilter] = useState("");
const [selectedRows, setSelectedRows] = useState([]);
const [editingCell, setEditingCell] = useState(null);
const [editValue, setEditValue] = useState("");
const [gridData, setGridData] = useState(data);

useEffect(() => {
setGridData(data);
}, [data]);

/* FPS counter */
useEffect(() => {
let frames = 0;
let last = performance.now();


function measure() {
  frames++;
  const now = performance.now();

  if (now - last >= 1000) {
    setFps(frames);
    frames = 0;
    last = now;
  }

  requestAnimationFrame(measure);
}

requestAnimationFrame(measure);

}, []);

/* sorting */
const sortByAmount = () => {
setSortOrder(prev => (prev === "asc" ? "desc" : "asc"));
};

/* row select toggle */
const handleRowClick = (rowId, e) => {

if (e.ctrlKey || e.metaKey) {

  setSelectedRows(prev => {
    if (prev.includes(rowId)) {
      return prev.filter(id => id !== rowId);
    }
    return [...prev, rowId];
  });

} else {

  setSelectedRows(prev => {
    if (prev.includes(rowId)) {
      return [];
    }
    return [rowId];
  });

}


};

/* cell editing */
const startEdit = (rowId, key, value) => {
  setEditingCell({ rowId, key });
  setEditValue(value);
};

const saveEdit = () => {

  if (!editingCell) return;

  const updated = gridData.map(row => {

    if (row.id === editingCell.rowId) {
      return {
        ...row,
        [editingCell.key]: editValue
      };
    }

    return row;

  });

  setGridData(updated);
  setEditingCell(null);

};

/* filtering */
const filteredData = gridData.filter(row => {

const merchantMatch =
  !search ||
  row.merchant.toLowerCase().includes(search.toLowerCase());

const statusMatch =
  !statusFilter || row.status === statusFilter;

return merchantMatch && statusMatch;

});

/* sorting */
const sortedData = [...filteredData].sort((a, b) => {

return sortOrder === "asc"
  ? a.amount - b.amount
  : b.amount - a.amount;


});

const totalRows = sortedData.length;

const visibleCount = Math.ceil(VIEWPORT_HEIGHT / ROW_HEIGHT);

const startIndex = Math.max(
0,
Math.floor(scrollTop / ROW_HEIGHT) - BUFFER
);

const endIndex = Math.min(
totalRows,
startIndex + visibleCount + BUFFER * 2
);

const visibleRows = sortedData.slice(startIndex, endIndex);

const handleScroll = () => {
if (containerRef.current) {
setScrollTop(containerRef.current.scrollTop);
}
};

return (
<div style={{ width: "100%" }}>

  {/* SEARCH */}
  <input
    data-test-id="filter-merchant"
    placeholder="Search merchant..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    style={{ padding: 8, marginBottom: 10 }}
  />

  {/* STATUS FILTERS */}
  <div style={{ marginBottom: 10 }}>

    <button onClick={() => setStatusFilter("")}>
      All
    </button>

    <button
      data-test-id="quick-filter-Completed"
      onClick={() => setStatusFilter("Completed")}
    >
      Completed
    </button>

    <button
      data-test-id="quick-filter-Pending"
      onClick={() => setStatusFilter("Pending")}
    >
      Pending
    </button>

    <button
      onClick={() => setStatusFilter("Failed")}
    >
      Failed
    </button>

  </div>

  {/* ROW COUNTER */}
  <div data-test-id="filter-count">
    Showing {totalRows} of {gridData.length} rows
  </div>

  {/* HEADER */}
  <div
    style={{
      display: "flex",
      fontWeight: "bold",
      padding: 10,
      minWidth: "1400px",
      background: "#f5f5f5"
    }}
  >

    <div
      data-test-id="header-id"
      className="pinned-column"
      style={{
        width: 80,
        position: "sticky",
        left: 0,
        background: "#f5f5f5",
        zIndex: 2
      }}
    >
      ID
    </div>

    <div
      className="pinned-column"
      style={{
        width: 200,
        position: "sticky",
        left: 80,
        background: "#f5f5f5",
        zIndex: 2
      }}
    >
      Date
    </div>

    <div style={{ width: 250 }}>Merchant</div>

    <div style={{ width: 150 }}>Category</div>

    <div
      data-test-id="header-amount"
      style={{ width: 120, cursor: "pointer" }}
      onClick={sortByAmount}
    >
      Amount
    </div>

    <div style={{ width: 120 }}>Status</div>

    <div style={{ width: 400 }}>Description</div>

  </div>

  {/* SCROLL CONTAINER */}
  <div
    ref={containerRef}
    onScroll={handleScroll}
    data-test-id="grid-scroll-container"
    style={{
      height: VIEWPORT_HEIGHT,
      width: "100%",
      overflowY: "scroll",
      overflowX: "auto",
      border: "1px solid #ccc",
      position: "relative"
    }}
  >

    {/* SIZER */}
    <div style={{ height: totalRows * ROW_HEIGHT }} />

    {/* ROW WINDOW */}
    <div
      data-test-id="grid-row-window"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        transform: `translateY(${startIndex * ROW_HEIGHT}px)`
      }}
    >

      {visibleRows.map((row, i) => {

        const rowIndex = startIndex + i;
        const selected = selectedRows.includes(row.id);

        return (
          <div
            key={row.id}
            data-test-id={`virtual-row-${rowIndex}`}
            data-selected={selected ? "true" : undefined}
            onClick={(e) => handleRowClick(row.id, e)}
            style={{
              display: "flex",
              height: ROW_HEIGHT,
              alignItems: "center",
              padding: "0 10px",
              minWidth: "1400px",
              background: selected ? "#d0ebff" : "white"
            }}
          >

            <div
              className="pinned-column"
              style={{
                width: 80,
                position: "sticky",
                left: 0,
                background: selected ? "#d0ebff" : "white"
              }}
            >
              {row.id}
            </div>

            <div
              className="pinned-column"
              style={{
                width: 200,
                position: "sticky",
                left: 80,
                background: selected ? "#d0ebff" : "white"
              }}
            >
              {new Date(row.date).toISOString()}
            </div>

            <div
              data-test-id={`cell-${rowIndex}-merchant`}
              style={{ width: 250 }}
             onDoubleClick={() =>
  startEdit(row.id, "merchant", row.merchant)
}
            >

              {editingCell &&
editingCell.rowId === row.id &&
editingCell.key === "merchant" ? (

                <input
                  value={editValue}
                  autoFocus
                  onChange={(e) => setEditValue(e.target.value)}
                  onBlur={saveEdit}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") saveEdit();
                  }}
                />

              ) : (

                row.merchant

              )}

            </div>

            <div style={{ width: 150 }}>{row.category}</div>

            <div style={{ width: 120 }}>${row.amount}</div>

            <div style={{ width: 120 }}>{row.status}</div>

            <div style={{ width: 400 }}>{row.description}</div>

          </div>
        );

      })}

    </div>
  </div>

  {/* DEBUG PANEL */}
  <div
    data-test-id="debug-panel"
    style={{
      position: "fixed",
      top: 20,
      right: 20,
      background: "black",
      color: "white",
      padding: 10
    }}
  >

    <div data-test-id="debug-fps">
      FPS: {fps}
    </div>

    <div data-test-id="debug-rendered-rows">
      Rendered Rows: {visibleRows.length}
    </div>

    <div data-test-id="debug-scroll-position">
      Row {startIndex} / {totalRows}
    </div>

  </div>

</div>

);
}
