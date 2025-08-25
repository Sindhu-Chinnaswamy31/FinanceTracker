import React, { useState } from "react";
import { Paper, TextField, Button, Typography, Box } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../store/authSlice";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { error, loading } = useSelector(s => s.auth);
  const dispatch = useDispatch();
  const nav = useNavigate();

  const onSubmit = async e => {
    e.preventDefault();
    const res = await dispatch(registerUser({ name, email, password }));
    if (res.meta.requestStatus === "fulfilled") nav("/");
  };

  return (
    <Box display="flex" justifyContent="center" mt={8}>
      <Paper sx={{ p: 4, width: 400 }}>
        <Typography variant="h5" mb={2}>Register</Typography>
        <form onSubmit={onSubmit}>
          <TextField fullWidth label="Name" required value={name} onChange={e=>setName(e.target.value)} margin="normal" />
          <TextField fullWidth label="Email" required type="email" value={email} onChange={e=>setEmail(e.target.value)} margin="normal" />
          <TextField fullWidth label="Password" type="password" required value={password} onChange={e=>setPassword(e.target.value)} margin="normal" />
          {error && <Typography color="error">{error}</Typography>}
          <Button fullWidth variant="contained" type="submit" disabled={loading} sx={{mt:2}}>
            {loading ? "Loading..." : "Create Account"}
          </Button>
        </form>
        <Typography variant="body2" mt={2}>
          Already have an account? <Link to="/login">Login</Link>
        </Typography>
      </Paper>
    </Box>
  );
}
