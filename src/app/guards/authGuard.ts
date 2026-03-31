import { redirect } from "react-router";
import { hasStoredAuth } from "../context/AuthContext";

/**
 * Loader para rutas protegidas: redirige a /login si no hay sesión.
 * Usar en la ruta padre (ej. Layout en "/").
 */
export function requireAuth(): null {
  if (!hasStoredAuth()) throw redirect("/login");
  return null;
}

/**
 * Loader para rutas solo invitados (ej. /login): redirige a / si ya hay sesión.
 */
export function requireGuest(): null {
  if (hasStoredAuth()) throw redirect("/");
  return null;
}
