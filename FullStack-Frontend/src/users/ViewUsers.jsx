import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router";

export default function ViewUsers() {
  const [user, setUser] = useState({
    name: "",
    username: "",
    email: ""
  });

  const { id } = useParams();

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const result = await axios.get(`http://localhost:8080/users/${id}`);
    setUser(result.data);
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow p-4 rounded">
            <h2 className="text-center mb-4">User Details</h2>
            <ul className="list-group list-group-flush">
              <li className="list-group-item">
                <b>ID:</b> {id}
              </li>
              <li className="list-group-item">
                <b>Name:</b> {user.name}
              </li>
              <li className="list-group-item">
                <b>Username:</b> {user.username}
              </li>
              <li className="list-group-item">
                <b>Email:</b> {user.email}
              </li>
            </ul>
            <div className="text-center mt-3">
              <Link className="btn btn-primary me-2" to={`/edituser/${id}`}>
                Edit
              </Link>
              <Link className="btn btn-secondary" to="/">
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
