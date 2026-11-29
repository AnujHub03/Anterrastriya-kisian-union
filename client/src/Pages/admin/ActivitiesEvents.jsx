import { useEffect, useState } from "react";
import { useAuth } from "../AuthCont";

const API =
  window.location.hostname === "localhost"
    ? "http://localhost:5000"
    : "https://anterrastriya-kisian-union-8cdn.onrender.com";

const initialForm = {
  titleHi: "",
  titleEn: "",
  date: "",
  locationHi: "",
  locationEn: "",
  type: "Rally",
  descHi: "",
  descEn: "",
};

const eventTypes = ["Rally", "Meeting", "Workshop"];

const EventsManagement = () => {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const { token } = useAuth();

  // GET ALL EVENTS
  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API}/api/events`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch events");
      }

      setEvents(data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchEvents();
    }
  }, [token]);

  // HANDLE INPUTS
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ADD / UPDATE EVENT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");

      const url = editingId
        ? `${API}/api/events/${editingId}`
        : `${API}/api/events`;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Operation failed");
      }

      setMessage(data.message || (editingId ? "Event updated!" : "Event added!"));
      closeForm();
      await fetchEvents();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  // EDIT EVENT
  const handleEdit = (event) => {
    setForm({
      titleHi: event.titleHi || "",
      titleEn: event.titleEn || "",
      date: event.date || "",
      locationHi: event.locationHi || "",
      locationEn: event.locationEn || "",
      type: event.type || "Rally",
      descHi: event.descHi || "",
      descEn: event.descEn || "",
    });

    setEditingId(event._id);
    setShowForm(true);
    setMessage("");
  };

  // DELETE EVENT
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this event?")) {
      return;
    }

    try {
      const response = await fetch(`${API}/api/events/${id}`, {
        method: "DELETE",
        credentials: "include",
        headers: {
          Authorization: token,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed");
      }

      setMessage(data.message || "Event deleted!");
      await fetchEvents();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(initialForm);
  };

  const today = new Date().toISOString().split("T")[0];
  const upcomingCount = events.filter((e) => e.date >= today).length;
  const pastCount = events.filter((e) => e.date < today).length;

  const filteredEvents = events.filter((event) =>
    [
      event.titleEn,
      event.titleHi,
      event.locationEn,
      event.locationHi,
      event.type,
    ].some((value) => value?.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl font-black">Events Management</h1>
          <p className="text-sm opacity-60 mt-1">
            Add, edit, or remove rallies, meetings, and workshops.
          </p>
        </div>

        <button
          onClick={() => {
            closeForm();
            setShowForm(true);
          }}
          className="btn bg-green-800 text-white hover:bg-green-900 p-4"
        >
          + Add New Event
        </button>
      </div>

      {/* MESSAGE */}
      {message && (
        <div className="alert">
          <span>{message}</span>
          <button onClick={() => setMessage("")}>✕</button>
        </div>
      )}

      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-base-200 rounded-2xl p-5">
          <p className="text-sm opacity-60">Total Events</p>
          <h2 className="text-3xl font-black mt-2">{events.length}</h2>
        </div>

        <div className="bg-base-200 rounded-2xl p-5">
          <p className="text-sm opacity-60">Upcoming Events</p>
          <h2 className="text-3xl font-black mt-2 text-green-600">
            {upcomingCount}
          </h2>
        </div>

        <div className="bg-base-200 rounded-2xl p-5">
          <p className="text-sm opacity-60">Past Events</p>
          <h2 className="text-3xl font-black mt-2 opacity-70">{pastCount}</h2>
        </div>
      </div>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search by event title, location, or type..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="input input-bordered w-full"
      />

      {/* ADD / EDIT FORM */}
      {showForm && (
        <div className="bg-base-200 rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-5">
            {editingId ? "Edit Event" : "Add New Event"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input
                name="titleEn"
                value={form.titleEn}
                onChange={handleChange}
                placeholder="Event Title (English) *"
                className="input input-bordered w-full"
                required
              />

              <input
                name="titleHi"
                value={form.titleHi}
                onChange={handleChange}
                placeholder="Event Title (Hindi)"
                className="input input-bordered w-full"
              />

              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                className="input input-bordered w-full"
                required
              />

              <select
                name="type"
                value={form.type}
                onChange={handleChange}
                className="select select-bordered w-full"
              >
                {eventTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>

              <input
                name="locationEn"
                value={form.locationEn}
                onChange={handleChange}
                placeholder="Location (English) *"
                className="input input-bordered w-full"
                required
              />

              <input
                name="locationHi"
                value={form.locationHi}
                onChange={handleChange}
                placeholder="Location (Hindi)"
                className="input input-bordered w-full"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <textarea
                name="descEn"
                value={form.descEn}
                onChange={handleChange}
                placeholder="Description (English) *"
                className="textarea textarea-bordered w-full h-24"
                required
              />

              <textarea
                name="descHi"
                value={form.descHi}
                onChange={handleChange}
                placeholder="Description (Hindi)"
                className="textarea textarea-bordered w-full h-24"
              />
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={loading}
                className="btn bg-green-800 text-white"
              >
                {loading
                  ? "Saving..."
                  : editingId
                  ? "Update Event"
                  : "Save Event"}
              </button>

              <button
                type="button"
                onClick={closeForm}
                className="btn btn-ghost"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* EVENTS TABLE */}
      <div className="overflow-x-auto bg-base-200 rounded-2xl">
        {loading && events.length === 0 ? (
          <p className="p-8 text-center">Loading events...</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Event Title</th>
                <th>Type</th>
                <th>Date</th>
                <th>Location</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredEvents.map((event) => {
                const isUpcoming = event.date >= today;
                return (
                  <tr key={event._id}>
                    <td>
                      <div className="font-bold">{event.titleEn}</div>
                      {event.titleHi && (
                        <div className="text-xs opacity-60">{event.titleHi}</div>
                      )}
                    </td>

                    <td>
                      <span
                        className={`badge text-white font-bold ${
                          event.type === "Rally"
                            ? "badge-error"
                            : event.type === "Meeting"
                            ? "badge-info"
                            : "badge-warning"
                        }`}
                      >
                        {event.type}
                      </span>
                    </td>

                    <td className="font-mono text-xs font-bold">{event.date}</td>

                    <td>
                      <div>{event.locationEn}</div>
                      {event.locationHi && (
                        <div className="text-xs opacity-60">
                          {event.locationHi}
                        </div>
                      )}
                    </td>

                    <td>
                      <span
                        className={`badge badge-sm font-bold ${
                          isUpcoming ? "badge-success text-white" : "badge-ghost"
                        }`}
                      >
                        {isUpcoming ? "Upcoming" : "Past"}
                      </span>
                    </td>

                    <td>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(event)}
                          className="btn btn-xs btn-info p-4"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(event._id)}
                          className="btn btn-xs btn-error  p-4"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredEvents.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-8">
                    No events found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default EventsManagement;