"use client";

import { useRef } from "react";
import { useGraphStore } from "@/app/store/useGraphStore";
import type { AppGraph } from "@/app/types";

const btnStyle: React.CSSProperties = {
  padding: "8px 16px",
  borderRadius: 8,
  border: "1px solid #d0d0d0",
  background: "#ffffff",
  cursor: "pointer",
  fontSize: 14,
  boxShadow: "0 1px 3px rgba(0,0,0,0.15)",
  width: "100%",
};

export function GraphSaveLoad() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    const { nodes, edges } = useGraphStore.getState();
    const graph: AppGraph = { nodes, edges };
    const json = JSON.stringify(graph, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "graph.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleLoadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const graph = JSON.parse(text) as AppGraph;

      if (!Array.isArray(graph.nodes) || !Array.isArray(graph.edges)) {
        alert("Файл не похож на граф: нет nodes или edges");
        return;
      }

      useGraphStore.setState({ nodes: graph.nodes, edges: graph.edges });
    } catch (err) {
      alert("Не удалось прочитать файл: " + (err as Error).message);
    } finally {
      e.target.value = "";
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <button style={btnStyle} onClick={handleSave}>
        Сохранить
      </button>
      <button style={btnStyle} onClick={handleLoadClick}>
        Загрузить
      </button>
      <input
        ref={fileInputRef}
        type="file"
        accept="application/json,.json"
        onChange={handleFileChange}
        style={{ display: "none" }}
      />
    </div>
  );
}
