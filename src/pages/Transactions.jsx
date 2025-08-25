import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTransactions, addTransaction, updateTransaction, deleteTransaction } from "../store/transactionSlice";
import {
  Paper, TextField, Button, Select, MenuItem, InputLabel, FormControl,
  Table, TableHead, TableRow, TableCell, TableBody, Typography, Box
} from "@mui/material";

export default function Transactions() {
  const dispatch = useDispatch();
  const { items } = useSelector(s => s.transactions);

  const [values, setValues] = useState({
    amount: "",
    type: "expense",
    category: "Food",
    date: new Date().toISOString().slice(0,10),
    note: ""
  });
  const [editing, setEditing] = useState(null);

  useEffect(() => { dispatch(fetchTransactions()); }, [dispatch]);

  const handleSubmit = async e => {
    e.preventDefault();
    const payload = { ...values, amount: Number(values.amount) };
    if (editing) {
      await dispatch(updateTransaction({ id: editing, body: payload }));
      setEditing(null);
    } else {
      await dispatch(addTransaction(payload));
    }
    setValues({ amount: "", type: "expense", category: "Food", date: new Date().toISOString().slice(0,10), note: "" });
  };

  const startEdit = t => {
    setEditing(t._id);
    setValues({
      amount: t.amount,
      type: t.type,
      category: t.category,
      date: t.date.slice(0,10),
      note: t.note || ""
    });
  };

  const categories = ["Food","Transport","Bills","Shopping","Entertainment","Salary","Other"];

  return (
    <Box>
      <Paper sx={{ p:2, mb:3 }}>
        <Typography variant="h6">{editing ? "Edit Transaction" : "Add Transaction"}</Typography>
        <Box component="form" onSubmit={handleSubmit} sx={{ display:"flex", flexWrap:"wrap", gap:2, mt:2 }}>
          <TextField label="Amount" type="number" value={values.amount} onChange={e=>setValues({...values, amount:e.target.value})} />
          <FormControl sx={{ minWidth:120 }}>
            <InputLabel>Type</InputLabel>
            <Select value={values.type} label="Type" onChange={e=>setValues({...values, type:e.target.value})}>
              <MenuItem value="income">Income</MenuItem>
              <MenuItem value="expense">Expense</MenuItem>
            </Select>
          </FormControl>
          <FormControl sx={{ minWidth:150 }}>
            <InputLabel>Category</InputLabel>
            <Select value={values.category} label="Category" onChange={e=>setValues({...values, category:e.target.value})}>
              {categories.map(c => <MenuItem key={c} value={c}>{c}</MenuItem>)}
            </Select>
          </FormControl>
          <TextField label="Date" type="date" InputLabelProps={{ shrink: true }} value={values.date} onChange={e=>setValues({...values, date:e.target.value})} />
          <TextField label="Note" value={values.note} onChange={e=>setValues({...values, note:e.target.value})} />
          <Button variant="contained" type="submit">{editing ? "Update" : "Add"}</Button>
          {editing && <Button onClick={()=>setEditing(null)}>Cancel</Button>}
        </Box>
      </Paper>

      <Paper sx={{ p:2 }}>
        <Typography variant="h6">Transactions</Typography>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Date</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Amount</TableCell>
              <TableCell>Note</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map(t => (
              <TableRow key={t._id}>
                <TableCell>{new Date(t.date).toLocaleDateString()}</TableCell>
                <TableCell>{t.type}</TableCell>
                <TableCell>{t.category}</TableCell>
                <TableCell>₹ {t.amount.toLocaleString()}</TableCell>
                <TableCell>{t.note}</TableCell>
                <TableCell>
                  <Button size="small" onClick={()=>startEdit(t)}>Edit</Button>
                  <Button size="small" color="error" onClick={()=>dispatch(deleteTransaction(t._id))}>Delete</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
}
