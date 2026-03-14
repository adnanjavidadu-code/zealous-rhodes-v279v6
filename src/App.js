import React, { useState, useEffect } from "react";
import { supabase } from "./supabaseClient";

export default function App() {
  const [transactions, setTransactions] = useState([]); // Initialized as empty array
  const [form, setForm] = useState({ date: "", from: "", to: "", amount: "" });

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    const { data } = await supabase.from("transactions").select("*");
    if (data) setTransactions(data);
  }

  async function addRecord() {
    const { error } = await supabase.from("transactions").insert([form]);
    if (!error) {
      setForm({ date: "", from: "", to: "", amount: "" });
      loadData();
    }
  }

  async function deleteRecord(id) {
    const { error } = await supabase.from("transactions").delete().eq("id", id);
    if (!error) loadData();
    else alert("You do not have permission to delete this record.");
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Transaction Records</h1>
      <input
        type="date"
        value={form.date}
        onChange={(e) => setForm({ ...form, date: e.target.value })}
      />
      <input
        placeholder="From"
        value={form.from}
        onChange={(e) => setForm({ ...form, from: e.target.value })}
      />
      <input
        placeholder="To"
        value={form.to}
        onChange={(e) => setForm({ ...form, to: e.target.value })}
      />
      <input
        placeholder="Amount"
        value={form.amount}
        onChange={(e) => setForm({ ...form, amount: e.target.value })}
      />
      <button onClick={addRecord}>Submit</button>

      <table border="1" style={{ marginTop: "20px", width: "100%" }}>
        <thead>
          <tr>
            <th>Date</th>
            <th>From</th>
            <th>To</th>
            <th>Amount</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((item) => (
            <tr key={item.id}>
              <td>{item.date}</td>
              <td>{item.from}</td>
              <td>{item.to}</td>
              <td>{item.amount}</td>
              <td>
                <button onClick={() => deleteRecord(item.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
