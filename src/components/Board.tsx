"use client";

import { useEffect, useState } from "react";
import { FlapText } from "./FlapText";
import { initialRows, rollNext, bumpRow, Row } from "@/lib/feed";

const COLS = {
  time: 5,
  dest: 14,
  via: 13,
  track: 3,
  status: 12,
};

const ROLL_EVERY = 6500;
const BUMP_EVERY = 1700;

export function Board({ rowCount = 7 }: { rowCount?: number }) {
  const [rows, setRows] = useState<Row[] | null>(null);

  useEffect(() => {
    setRows(initialRows(rowCount));
  }, [rowCount]);

  useEffect(() => {
    if (!rows) return;
    const id = setInterval(() => setRows((r) => (r ? rollNext(r) : r)), ROLL_EVERY);
    return () => clearInterval(id);
  }, [rows]);

  useEffect(() => {
    if (!rows) return;
    const id = setInterval(() => {
      setRows((r) => {
        if (!r) return r;
        const i = Math.floor(Math.random() * r.length);
        const copy = [...r];
        copy[i] = bumpRow(copy[i]);
        return copy;
      });
    }, BUMP_EVERY);
    return () => clearInterval(id);
  }, [rows]);

  const placeholder: Row[] = Array.from({ length: rowCount }, () => ({
    time: "",
    dest: "",
    via: "",
    track: "",
    status: "",
  }));

  const display = rows ?? placeholder;

  return (
    <div className="board">
      <div className="board-header">
        <span style={{ width: `${COLS.time}ch` }}>TIME</span>
        <span style={{ width: `${COLS.dest}ch` }}>DESTINATION</span>
        <span style={{ width: `${COLS.via}ch` }}>VIA</span>
        <span style={{ width: `${COLS.track}ch` }}>TR</span>
        <span style={{ width: `${COLS.status}ch` }}>STATUS</span>
      </div>
      <div className="board-rows">
        {display.map((row, i) => (
          <div className="board-row" key={i}>
            <FlapText value={row.time} width={COLS.time} />
            <FlapText value={row.dest} width={COLS.dest} />
            <FlapText value={row.via} width={COLS.via} />
            <FlapText value={row.track} width={COLS.track} />
            <FlapText value={row.status} width={COLS.status} />
          </div>
        ))}
      </div>
    </div>
  );
}
