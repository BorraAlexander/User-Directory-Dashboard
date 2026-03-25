import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

const UserDetail = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((response) => response.json())
      .then((data) => setUser(data));
  }, [id]);

  if (!user)
    return (
      <div className="container mt-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );

  return (
    <div className="container mt-5">
      <h1 className="mb-4">User Detail</h1>
      <Link to="/" className="btn btn-secondary mb-3">
        Back to Dashboard
      </Link>
      <div className="card">
        <div className="card-body">
          <h2 className="card-title">{user.name}</h2>
          <p className="card-text">
            <strong>Username:</strong> {user.username}
          </p>
          <p className="card-text">
            <strong>Email:</strong> {user.email}
          </p>
          <p className="card-text">
            <strong>Phone:</strong> {user.phone}
          </p>
          <p className="card-text">
            <strong>Website:</strong>{" "}
            <a
              href={`http://${user.website}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {user.website}
            </a>
          </p>
          <h3>Company</h3>
          <p className="card-text">
            <strong>Name:</strong> {user.company.name}
          </p>
          <p className="card-text">
            <strong>Catch Phrase:</strong> {user.company.catchPhrase}
          </p>
          <p className="card-text">
            <strong>BS:</strong> {user.company.bs}
          </p>
          <h3>Address</h3>
          <p className="card-text">
            <strong>Street:</strong> {user.address.street}
          </p>
          <p className="card-text">
            <strong>Suite:</strong> {user.address.suite}
          </p>
          <p className="card-text">
            <strong>City:</strong> {user.address.city}
          </p>
          <p className="card-text">
            <strong>Zipcode:</strong> {user.address.zipcode}
          </p>
          <p className="card-text">
            <strong>Geo:</strong> Lat: {user.address.geo.lat}, Lng:{" "}
            {user.address.geo.lng}
          </p>
        </div>
      </div>
    </div>
  );
};

export default UserDetail;
