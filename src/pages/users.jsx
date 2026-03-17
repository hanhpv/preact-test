import { render } from "preact";
import { useEffect, useState } from "preact/hooks";
import { getAppElement, getPageContext } from "../shared/page-context.js";

function UsersPage() {
  const [users, setUsers] = useState([]);
  const [status, setStatus] = useState("loading");
  const { apiBase } = getPageContext();

  useEffect(() => {
    let cancelled = false;

    async function loadUsers() {
      try {
        const response = await fetch(`${apiBase}/users`);
        const data = await response.json();

        if (!cancelled) {
          setUsers(data);
          setStatus("ready");
        }
      } catch (error) {
        console.error(error);

        if (!cancelled) {
          setStatus("error");
        }
      }
    }

    loadUsers();

    return () => {
      cancelled = true;
    };
  }, [apiBase]);

  return (
    <section class="panel">
      <div class="panel-heading">
        <div>
          <p class="eyebrow">Users</p>
          <h1>Directory loaded from JSONPlaceholder</h1>
        </div>
        <a class="button-link" href="/user_edit.html?userId=1">
          Open sample edit page
        </a>
      </div>

      {status === "loading" && <p class="status">Loading users...</p>}
      {status === "error" && (
        <p class="status error">Could not load users from the configured API.</p>
      )}

      {status === "ready" && (
        <div class="list-grid">
          {users.map((user) => (
            <article class="card" key={user.id}>
              <div class="card-title-row">
                <h2>{user.name}</h2>
                <span class="pill">#{user.id}</span>
              </div>
              <p>{user.email}</p>
              <p>{user.company.name}</p>
              <p>{user.address.city}</p>
              <div class="card-actions">
                <a class="text-link" href={`/user_edit.html?userId=${user.id}`}>
                  Edit user
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

const app = getAppElement();

if (app) {
  render(<UsersPage />, app);
}
