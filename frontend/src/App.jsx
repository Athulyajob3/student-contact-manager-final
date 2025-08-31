 import { useState, useEffect } from "react";
import {
  Container,
  Card,
  CardContent,
  CardHeader,
  TextField,
  Button,
  Grid,
  Typography,
  IconButton,
  Divider,
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "./services/api";

function App() {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [students, setStudents] = useState([]);
  const [editingId, setEditingId] = useState(null);
 
  const fetchStudents = async () => {
    const res = await getStudents();
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await updateStudent(editingId, form);
      setEditingId(null);
    } else {
      await addStudent(form);
    }

    setForm({ name: "", email: "", phone: "" });
    fetchStudents(); 
  };

  const handleEdit = (student) => {
    setForm({ name: student.name, email: student.email, phone: student.phone });
    setEditingId(student.id);
  };

  const handleDelete = async (id) => {
    await deleteStudent(id);
    fetchStudents();
  };

  return (
    <Container maxWidth="md" className="mt-5">
      <Card className="shadow-lg rounded-4">
        <CardHeader
          title="📘 Student Contact Manager"
          sx={{
            textAlign: "center",
            background: "linear-gradient(90deg, #007bff, #00c6ff)",
            color: "white",
            fontWeight: "bold",
            fontSize: "1.5rem",
          }}
        />
        <CardContent>
          
          <form onSubmit={handleSubmit}>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} sm={4}>
                <TextField
                  label="Name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  fullWidth
                  required
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  label="Email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  fullWidth
                  required
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  label="Phone"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  fullWidth
                  required
                />
              </Grid>
              <Grid item xs={12} className="text-center">
                <Button
                  type="submit"
                  variant="contained"
                  sx={{
                    background: editingId
                      ? "linear-gradient(90deg, #ff9800, #ffc107)"
                      : "linear-gradient(90deg, #28a745, #4caf50)",
                    color: "white",
                    fontWeight: "bold",
                    px: 4,
                    py: 1,
                    borderRadius: "20px",
                  }}
                >
                  {editingId ? "Update Student" : "Add Student"}
                </Button>
              </Grid>
            </Grid>
          </form>

          <Divider className="my-4" />

          
          <div className="mt-3">
            {students.length === 0 ? (
              <Typography variant="h6" align="center" color="textSecondary">
                 No contacts added yet
              </Typography>
            ) : (
              students.map((s) => (
                <Card
                  key={s.id}
                  className="mb-3 shadow-sm"
                  sx={{
                    borderRadius: "15px",
                    background: "#f9f9f9",
                  }}
                >
                  <CardContent>
                    <Grid container justifyContent="space-between">
                      <Grid item>
                        <Typography variant="h6" color="primary">
                          {s.name}
                        </Typography>
                        <Typography>Email: {s.email}</Typography>
                        <Typography>Phone: {s.phone}</Typography>
                      </Grid>
                      <Grid item>
                        <IconButton
                          color="primary"
                          onClick={() => handleEdit(s)}
                        >
                          <Edit />
                        </IconButton>
                        <IconButton
                          color="error"
                          onClick={() => handleDelete(s.id)}
                        >
                          <Delete />
                        </IconButton>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </Container>
  );
}

export default App;
