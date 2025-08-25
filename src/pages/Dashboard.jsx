import React, { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTransactions } from "../store/transactionSlice";
import { Grid, Card, CardContent, Typography } from "@mui/material";
import { BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Legend, ResponsiveContainer } from "recharts";

export default function Dashboard() {
  const dispatch = useDispatch();
  const { items } = useSelector(s => s.transactions);

  useEffect(() => { dispatch(fetchTransactions()); }, [dispatch]);

  const totals = useMemo(() => {
    let income = 0, expense = 0;
    items.forEach(t => { if (t.type === "income") income += t.amount; else expense += t.amount; });
    return { income, expense, balance: income - expense };
  }, [items]);

  const categoryMap = useMemo(() => {
    const map = {};
    items.forEach(t => { if (t.type === "expense") map[t.category] = (map[t.category] || 0) + t.amount; });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [items]);

  const barData = [
    { name: "Income", value: totals.income },
    { name: "Expense", value: totals.expense }
  ];

  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Typography variant="h6">Total Balance</Typography>
            <Typography variant="h4" color={totals.balance >= 0 ? "success.main" : "error.main"}>
              ₹ {totals.balance.toLocaleString()}
            </Typography>
            <Typography color="text.secondary">
              Income: ₹ {totals.income.toLocaleString()} | Expense: ₹ {totals.expense.toLocaleString()}
            </Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={6}>
        <Card sx={{ height: 320 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>Income vs Expense</Typography>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={barData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#1976d2" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={6}>
        <Card sx={{ height: 320 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>Category-wise Spending</Typography>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={categoryMap} dataKey="value" nameKey="name" outerRadius={100} label />
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}
