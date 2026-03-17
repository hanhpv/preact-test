import { render } from "preact";
import { useEffect, useState } from "preact/hooks";
import { getAppElement, getPageContext } from "../shared/page-context.js";

function Field({ label, value, type = "text" }) {
  return (
    <label class="field">
      <span>{label}</span>
      <input type={type} value={value ?? ""} readOnly />
    </label>
  );
}

function UserEditPage({ userId }) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading");
  const { apiBase } = getPageContext();

  useEffect(() => {
    let cancelled = false;

    async function loadUser() {
      try {
        const response = await fetch(`${apiBase}/users/${userId}`);
        const data = await response.json();

        if (!cancelled) {
          setUser(data);
          setStatus("ready");
        }
      } catch (error) {
        console.error(error);

        if (!cancelled) {
          setStatus("error");
        }
      }
    }

    loadUser();

    return () => {
      cancelled = true;
    };
  }, [apiBase, userId]);

  if (status === "loading") {
    return (
      <section class="panel">
        <p class="status">Loading user #{userId}...</p>
      </section>
    );
  }

  if (status === "error" || !user) {
    return (
      <section class="panel">
        <p class="status error">Could not load user #{userId}.</p>
      </section>
    );
  }

  return (
    <section class="panel form-panel">
      <div class="panel-heading">
        <div>
          <p class="eyebrow">User edit</p>
          <h1>Edit form mounted into a server-rendered page</h1>
        </div>
        <a class="button-link secondary" href="/users.html">
          Back to users
        </a>
      </div>

      <form class="edit-form">
        <Field label="Name" value={user.name} />
        <Field label="Username" value={user.username} />
        <Field label="Email" value={user.email} type="email" />
        <Field label="Phone" value={user.phone} />
        <Field label="Website" value={user.website} />
        <Field label="City" value={user.address?.city} />
        <Field label="Company" value={user.company?.name} />

        <div class="form-actions">
          <button type="button" disabled>
            Save disabled in PoC
          </button>
        </div>
      </form>
    </section>
  );
}

const app = getAppElement();
const { userId } = getPageContext();

if (app) {
  render(<UserEditPage userId={userId} />, app);
}
