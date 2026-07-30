"use client";

import { useState, useEffect } from "react";
import Icon from "@/components/Icon";
import { specialties, cities } from "@/lib/medical";
import type { Doctor } from "@/lib/store/doctors";

export default function AdminDoctors() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [editing, setEditing] = useState<Doctor | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: "",
    specialty: specialties[0].value,
    city: cities[0] as string,
    phone: "",
    address: "",
  });

  useEffect(() => {
    loadDoctors();
  }, []);

  async function loadDoctors() {
    const res = await fetch("/api/doctors");
    const data = await res.json();
    setDoctors(data);
  }

  function resetForm() {
    setForm({
      name: "",
      specialty: specialties[0].value,
      city: cities[0] as string,
      phone: "",
      address: "",
    });
    setEditing(null);
    setShowForm(false);
  }

  function startEdit(doctor: Doctor) {
    setForm({
      name: doctor.name,
      specialty: doctor.specialty,
      city: doctor.city,
      phone: doctor.phone,
      address: doctor.address,
    });
    setEditing(doctor);
    setShowForm(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (editing) {
      await fetch(`/api/doctors/${editing.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } else {
      await fetch("/api/doctors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }

    resetForm();
    loadDoctors();
  }

  async function handleDelete(id: string) {
    if (!confirm("Confirmer la suppression ?")) return;
    await fetch(`/api/doctors/${id}`, { method: "DELETE" });
    loadDoctors();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-ink">Gestion des médecins</h2>
        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary/90 transition-colors"
        >
          <Icon name="plus" size={18} />
          Ajouter
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="panel p-6 mb-6 space-y-4">
          <h3 className="text-lg font-semibold text-ink">
            {editing ? "Modifier" : "Ajouter un médecin"}
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-ink-muted mb-1">
                Nom
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-surface border border-[var(--glass-border)] text-ink focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink-muted mb-1">
                Spécialité
              </label>
              <select
                value={form.specialty}
                onChange={(e) => setForm({ ...form, specialty: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-surface border border-[var(--glass-border)] text-ink focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {specialties.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.labelFr}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-ink-muted mb-1">
                Ville
              </label>
              <select
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-surface border border-[var(--glass-border)] text-ink focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {cities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-ink-muted mb-1">
                Téléphone
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-surface border border-[var(--glass-border)] text-ink focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-ink-muted mb-1">
                Adresse
              </label>
              <input
                type="text"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-surface border border-[var(--glass-border)] text-ink focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
          <div className="flex gap-3">
            <button
              type="submit"
              className="px-6 py-2.5 bg-primary text-white rounded-xl hover:bg-primary/90 transition-colors font-medium"
            >
              Enregistrer
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="px-6 py-2.5 text-ink-muted hover:text-ink transition-colors"
            >
              Annuler
            </button>
          </div>
        </form>
      )}

      {doctors.length === 0 ? (
        <div className="panel p-8 text-center text-ink-muted">
          Aucun médecin enregistré.
        </div>
      ) : (
        <div className="space-y-3">
          {doctors.map((doctor) => (
            <div
              key={doctor.id}
              className="panel p-4 flex items-center justify-between"
            >
              <div>
                <p className="font-semibold text-ink">{doctor.name}</p>
                <p className="text-sm text-mint">{doctor.specialty}</p>
                <p className="text-sm text-ink-muted">
                  {doctor.city}
                  {doctor.phone && ` · ${doctor.phone}`}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => startEdit(doctor)}
                  className="p-2 text-ink-muted hover:text-primary transition-colors"
                  aria-label="Modifier"
                >
                  <Icon name="edit" size={18} />
                </button>
                <button
                  onClick={() => handleDelete(doctor.id)}
                  className="p-2 text-ink-muted hover:text-red-500 transition-colors"
                  aria-label="Supprimer"
                >
                  <Icon name="trash" size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
