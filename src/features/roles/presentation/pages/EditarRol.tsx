import React, { useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";
import { Button } from "../../../../shared/components/ui/button";
import { Input } from "../../../../shared/components/ui/input";
import { Textarea } from "../../../../shared/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../../../shared/components/ui/form";
import { editarRolSchema, type EditarRolFormValues } from "../schemas/rolSchema";
import { useRolesStore } from "../stores/rolesStore";

export function EditarRol() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const roles = useRolesStore((s) => s.roles);
  const updateRol = useRolesStore((s) => s.updateRol);
  const rol = id ? roles.find((r) => r.id === Number(id)) ?? null : null;

  const form = useForm<EditarRolFormValues>({
    resolver: zodResolver(editarRolSchema),
    defaultValues: { nombre: "", descripcion: "" },
  });

  useEffect(() => {
    if (rol) {
      form.reset({ nombre: rol.nombre, descripcion: rol.descripcion });
    }
  }, [rol, form]);

  async function onSubmit(values: EditarRolFormValues) {
    if (!id) return;
    const updated = await updateRol(Number(id), values);
    if (updated) navigate("/roles");
  }

  if (id && !rol) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              to="/roles"
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-colors"
              aria-label="Volver a roles"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
                Rol no encontrado
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                No se puede editar un rol inexistente.
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <Link
            to="/roles"
            className="text-blue-600 dark:text-blue-400 hover:underline text-sm font-medium"
          >
            Volver al listado
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            to="/roles"
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-colors"
            aria-label="Volver a roles"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
              Editar rol
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Modificar datos de {rol?.nombre ?? "rol"}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Datos del rol
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Actualizá el nombre y la descripción del rol.
          </p>
        </div>
        <div className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="nombre"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nombre</FormLabel>
                    <FormControl>
                      <Input placeholder="ej: Operador" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="descripcion"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Descripción</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Descripción del rol y permisos asociados..."
                        rows={4}
                        className="resize-y min-h-24"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex items-center gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                <Button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Guardar cambios
                </Button>
                <Link to="/roles">
                  <button
                    type="button"
                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-300 text-sm font-medium"
                  >
                    Cancelar
                  </button>
                </Link>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
