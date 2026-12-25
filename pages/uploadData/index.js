import { getDatabase, ref, update } from "firebase/database";
import React, { useContext, useState } from "react";
import { UserContext } from "../../context/AuthContext";
import * as XLSX from "xlsx";

export default function UploadData() {
  const { user } = useContext(UserContext);
  const [rows, setRows] = useState([]);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const readFile = async (event) => {
    setRows([]);
    setMessage("");
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const workbook = XLSX.read(await file.arrayBuffer(), { type: "array" });
      const data = XLSX.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]]);
      if (!data.length) throw new Error("The first sheet is empty.");
      const keys = new Set();
      data.forEach((row) => {
        if (row.Username == null || row._key == null) throw new Error("Every row needs Username and _key columns.");
        const key = String(row.Username) + String(row._key);
        if (!key || /[.#$\[\]\/]/.test(key) || keys.has(key)) throw new Error("Customer keys must be valid and unique.");
        keys.add(key);
      });
      setRows(data);
      setMessage(`${data.length} customers ready to upload.`);
    } catch (error) { setMessage(error.message || "Unable to read this file."); }
  };
  const upload = async () => {
    if (!user?.email || !rows.length || saving) return;
    setSaving(true);
    try {
      const updates = {};
      rows.forEach((row) => {
        updates["org/" + user.email.split("@")[0] + "/users/" + String(row.Username) + String(row._key)] = row;
      });
      await update(ref(getDatabase()), updates);
      setMessage("Customer data uploaded.");
    } catch { setMessage("Upload failed. Check your database permissions."); }
    finally { setSaving(false); }
  };
  return <main className="p-8">
    <h1>Upload customer data</h1>
    <p>The first worksheet must contain Username and _key columns. Existing customer records with the same key are replaced.</p>
    <input aria-label="Customer spreadsheet" type="file" accept=".xlsx,.xls,.csv" onChange={readFile} />
    <button className="btn btn-primary" disabled={!rows.length || saving} onClick={upload}>{saving ? "Uploading…" : "Upload"}</button>
    <p role="status">{message}</p>
  </main>;
}
