import React, { useState, useEffect } from "react";
import axios from "axios";

function Shortener() {
  const [longUrl, setLongUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [links, setLinks] = useState([]);

  
  const fetchLinks = async () => {
    const res = await axios.get("http://localhost:5000");
    setLinks(res.data);
  };

  useEffect(() => {
    fetchLinks();
  }, []);

  
  const handleShorten = async () => {
    if (!longUrl) return alert("Please enter URL");

    const res = await axios.post("http://localhost:5000/shorten", { longUrl });
    setShortUrl(res.data.shortUrl);
    setLongUrl("");
    fetchLinks();
  };

  
  const deleteLink = async (id) => {
    await axios.delete(`http://localhost:5000/delete/${id}`);
    fetchLinks();
  };

  return (
    <div style={styles.container}>
      <h2>URL Shortener</h2>

      <div style={styles.inputBox}>
        <input
          type="text"
          placeholder="Enter Long URL"
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
          style={styles.input}
        />

        <button onClick={handleShorten} style={styles.button}>
          Shorten
        </button>
      </div>

      {shortUrl && (
        <p style={styles.shortUrl}>
          Short URL:{" "}
          <a href={shortUrl} target="_blank" rel="noreferrer">
            {shortUrl}
          </a>
        </p>
      )}

      <h3>All Links</h3>

      <table style={styles.table}>
        <thead>
          <tr>
            <th>Long URL</th>
            <th>Short URL</th>
            <th>Clicks</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {links.map((l) => (
            <tr key={l._id}>
              <td>{l.longUrl}</td>

              <td>
                <a
                  href={`http://localhost:5000/${l.shortId}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {l.shortId}
                </a>
              </td>

              <td>{l.clicks}</td>

              <td>
                <button
                  onClick={() => deleteLink(l._id)}
                  style={styles.deleteBtn}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}


const styles = {
  container: {
    width: "80%",
    margin: "auto",
    textAlign: "center",
  },
  inputBox: {
    marginTop: "20px",
  },
  input: {
    width: "320px",
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid gray",
    marginRight: "10px",
  },
  button: {
    padding: "10px 20px",
    border: "none",
    background: "blue",
    color: "white",
    borderRadius: "5px",
    cursor: "pointer",
  },
  shortUrl: {
    marginTop: "20px",
    fontSize: "18px",
  },
  table: {
    marginTop: "25px",
    width: "100%",
    borderCollapse: "collapse",
  },
  deleteBtn: {
    padding: "6px 12px",
    border: "none",
    background: "red",
    color: "white",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Shortener;
